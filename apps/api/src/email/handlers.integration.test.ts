import { execFile } from "node:child_process";
import { randomUUID } from "node:crypto";
import { createRequire } from "node:module";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { promisify } from "node:util";
import { PrismaClient } from "@prisma/client";
import { MySqlContainer, type StartedMySqlContainer } from "@testcontainers/mysql";
import { afterAll, beforeAll, beforeEach, describe, expect, it } from "vitest";
import { PermanentError } from "../jobs/errors";
import { startRunner } from "../jobs/runner";
import { emailHandlers } from "./handlers";
import type { OutboundEmail } from "./sender";

const exec = promisify(execFile);
const apiRoot = join(dirname(fileURLToPath(import.meta.url)), "../..");

describe("email handlers", () => {
  let container: StartedMySqlContainer | undefined;
  let prisma: PrismaClient | undefined;

  beforeAll(async () => {
    container = await new MySqlContainer("mysql:8.0")
      .withDatabase("easync")
      .withUsername("easync")
      .withRootPassword("root")
      .withUserPassword("easync")
      .start();
    const url = `mysql://${encodeURIComponent(container.getUsername())}:${encodeURIComponent(container.getUserPassword())}@${container.getHost()}:${container.getMappedPort(3306)}/${container.getDatabase()}`;
    const prismaCli = createRequire(import.meta.url).resolve("prisma/build/index.js");
    await exec(process.execPath, [prismaCli, "migrate", "deploy"], {
      cwd: apiRoot,
      env: { ...process.env, DATABASE_URL: url },
    });
    prisma = new PrismaClient({ datasources: { db: { url } } });
  });

  afterAll(async () => {
    await prisma?.$disconnect();
    await container?.stop();
  });

  beforeEach(async () => {
    await prisma!.lead.deleteMany();
  });

  async function createLead(overrides: { email?: string; name?: string; flags?: object } = {}) {
    return prisma!.lead.create({
      data: {
        clientEventId: randomUUID(),
        name: overrides.name ?? "Jane <script>",
        email: overrides.email ?? `jane.${randomUUID()}@company.com`,
        designation: "CEO",
        company: "A&B",
        country: "US",
        phoneE164: "+16502530000",
        need: "Set up an LLP",
        industry: "Manufacturing",
        flags: overrides.flags ?? {},
      },
    });
  }

  it("sends a confirmation and an admin notice, then marks the jobs done", async () => {
    const lead = await createLead();
    await prisma!.job.createMany({
      data: ["USER_CONFIRMATION", "ADMIN_NOTIFY"].map((type) => ({
        leadId: lead.id,
        type,
        status: "PENDING",
        attempts: 0,
        runAt: new Date(),
      })),
    });
    const sent: OutboundEmail[] = [];
    const lines: string[] = [];
    const handlers = emailHandlers(prisma!, { send: async (message) => void sent.push(message) }, ["advisor@easync.example"]);
    const runner = startRunner({
      prisma: prisma!,
      handlers,
      pollMs: 20,
      log: {
        info: (data, message) => lines.push(JSON.stringify({ ...data, message })),
        error: (data, message) => lines.push(JSON.stringify({ ...data, message })),
      },
    });
    const done = async () => (await prisma!.job.count({ where: { leadId: lead.id, status: "DONE" } })) === 2;
    const started = Date.now();
    while (!(await done())) {
      if (Date.now() - started > 5000) throw new Error("timed out");
      await new Promise((resolve) => setTimeout(resolve, 20));
    }
    await runner.stop();

    const confirmation = sent.find((message) => message.to.includes(lead.email));
    const notice = sent.find((message) => message.to.includes("advisor@easync.example"));
    expect(confirmation?.html).toContain("Jane &lt;script&gt;");
    expect(confirmation?.html).not.toContain("<script>");
    expect(confirmation?.subject).toBe("We received your consultation request");
    expect(notice?.subject).toBe("New consultation");
    expect(notice?.html).toContain("A&amp;B");
    expect(notice?.text).toContain(lead.id);
    expect(lines.join("\n")).not.toContain(lead.email);
    expect(lines.join("\n")).not.toContain("<script>");
  });

  it("tags the admin notice for a repeat from a free address", async () => {
    const lead = await createLead({
      email: `person.${randomUUID()}@gmail.com`,
      flags: { repeatOf: randomUUID(), freeEmail: true },
    });
    const sent: OutboundEmail[] = [];
    const handlers = emailHandlers(prisma!, { send: async (message) => void sent.push(message) }, ["advisor@easync.example"]);
    await handlers.ADMIN_NOTIFY({ id: randomUUID(), leadId: lead.id, type: "ADMIN_NOTIFY", attempts: 1 });
    expect(sent[0]?.subject).toBe("New consultation [Repeat] [Free email]");
    expect(sent[0]?.to).toEqual(["advisor@easync.example"]);
  });

  it("does not retry a missing lead", async () => {
    const handlers = emailHandlers(prisma!, { send: async () => undefined }, ["advisor@easync.example"]);
    await expect(
      handlers.USER_CONFIRMATION({ id: randomUUID(), leadId: randomUUID(), type: "USER_CONFIRMATION", attempts: 1 }),
    ).rejects.toBeInstanceOf(PermanentError);
  });
});
