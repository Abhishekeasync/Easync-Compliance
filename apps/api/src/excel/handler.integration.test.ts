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
import { excelHandlers } from "./handler";
import type { SheetValues } from "./row";
import type { SheetWriter } from "./writer";

const exec = promisify(execFile);
const apiRoot = join(dirname(fileURLToPath(import.meta.url)), "../..");

describe("excel handler", () => {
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

  async function createLead() {
    return prisma!.lead.create({
      data: {
        clientEventId: randomUUID(),
        name: "Jane Carter",
        email: `jane.${randomUUID()}@company.com`,
        designation: "CEO",
        company: "=HYPERLINK(\"http://evil\")",
        country: "US",
        phoneE164: "+16502530000",
        need: "Set up an LLP",
        industry: "Manufacturing",
        ipHash: "a".repeat(64),
        flags: { repeatOf: randomUUID(), freeEmail: true, disposable: true, captchaUnverified: true },
      },
    });
  }

  it("appends the lead once and keeps the address out of the log", async () => {
    const lead = await createLead();
    await prisma!.job.create({
      data: { leadId: lead.id, type: "EXCEL_SYNC", status: "PENDING", attempts: 0, runAt: new Date() },
    });
    const sent: Array<{ leadId: string; values: SheetValues; attempt: number }> = [];
    const lines: string[] = [];
    const writer: SheetWriter = {
      append: async (leadId, values, attempt) => void sent.push({ leadId, values, attempt }),
    };
    const runner = startRunner({
      prisma: prisma!,
      handlers: excelHandlers(prisma!, writer),
      pollMs: 20,
      log: {
        info: (data, message) => lines.push(JSON.stringify({ ...data, message })),
        error: (data, message) => lines.push(JSON.stringify({ ...data, message })),
      },
    });
    const started = Date.now();
    let done = false;
    while (!done) {
      if (Date.now() - started > 5000) throw new Error("timed out");
      done = (await prisma!.job.count({ where: { leadId: lead.id, status: "DONE" } })) === 1;
      if (!done) await new Promise((resolve) => setTimeout(resolve, 20));
    }
    await runner.stop();

    expect(sent[0]?.leadId).toBe(lead.id);
    expect(sent[0]?.attempt).toBe(1);
    expect(sent[0]?.values["Lead ID"]).toBe(lead.id);
    expect(sent[0]?.values.Company).toBe("'=HYPERLINK(\"http://evil\")");
    expect(sent[0]?.values.Phone).toBe("'+16502530000");
    expect(sent[0]?.values.Country).toBe("US");
    expect(sent[0]?.values.Status).toBe("new");
    expect(JSON.stringify(sent[0]?.values)).not.toContain("a".repeat(64));
    expect(lines.join("\n")).not.toContain(lead.email);
  });

  it("stores a fixed error when the workbook call fails with the person's address", async () => {
    const lead = await createLead();
    await prisma!.job.create({
      data: { leadId: lead.id, type: "EXCEL_SYNC", status: "PENDING", attempts: 0, runAt: new Date() },
    });
    const lines: string[] = [];
    const writer: SheetWriter = {
      append: async () => {
        throw new Error(lead.email);
      },
    };
    const runner = startRunner({
      prisma: prisma!,
      handlers: excelHandlers(prisma!, writer),
      pollMs: 20,
      log: {
        info: (data, message) => lines.push(JSON.stringify({ ...data, message })),
        error: (data, message) => lines.push(JSON.stringify({ ...data, message })),
      },
    });
    const started = Date.now();
    let lastError: string | null = null;
    while (!lastError) {
      if (Date.now() - started > 5000) throw new Error("timed out");
      lastError = (await prisma!.job.findFirst({ where: { leadId: lead.id } }))?.lastError ?? null;
      if (!lastError) await new Promise((resolve) => setTimeout(resolve, 20));
    }
    await runner.stop();
    expect(lastError).toBe("job failed");
    expect(lines.join("\n")).not.toContain(lead.email);
  });

  it("does not retry a missing lead", async () => {
    const handlers = excelHandlers(prisma!, { append: async () => undefined });
    await expect(handlers.EXCEL_SYNC({ id: randomUUID(), leadId: randomUUID(), type: "EXCEL_SYNC", attempts: 1 })).rejects.toBeInstanceOf(
      PermanentError,
    );
  });
});
