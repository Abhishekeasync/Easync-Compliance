import { execFile } from "node:child_process";
import { randomUUID } from "node:crypto";
import { createRequire } from "node:module";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { promisify } from "node:util";
import { PrismaClient } from "@prisma/client";
import { MySqlContainer, type StartedMySqlContainer } from "@testcontainers/mysql";
import { afterAll, beforeAll, beforeEach, describe, expect, it } from "vitest";
import { PermanentError, RetryableError } from "./errors";
import { claimJob, reapStuck } from "./queue";
import { startRunner, type JobHandler } from "./runner";

const exec = promisify(execFile);
const apiRoot = join(dirname(fileURLToPath(import.meta.url)), "../..");

describe("job runner", () => {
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

  async function createLead(email = `queue.${randomUUID()}@example.com`) {
    return prisma!.lead.create({
      data: {
        clientEventId: randomUUID(),
        name: "Queue Test",
        email,
        designation: "CEO",
        company: "Acme",
        country: "US",
        need: "Set up an LLP",
        flags: {},
      },
      select: { id: true, email: true },
    });
  }

  async function createJob(leadId: string, type: string, overrides: { attempts?: number; status?: string; lockedAt?: Date; runAt?: Date } = {}) {
    return prisma!.job.create({
      data: {
        leadId,
        type,
        status: overrides.status ?? "PENDING",
        attempts: overrides.attempts ?? 0,
        runAt: overrides.runAt ?? new Date(),
        lockedAt: overrides.lockedAt,
      },
    });
  }

  async function waitFor(predicate: () => Promise<boolean> | boolean) {
    const started = Date.now();
    while (!(await predicate())) {
      if (Date.now() - started > 5000) throw new Error("timed out");
      await new Promise((resolve) => setTimeout(resolve, 20));
    }
  }

  it("retries a failed job without running it again before the backoff", async () => {
    const lead = await createLead();
    const job = await createJob(lead.id, "ADMIN_NOTIFY");
    const runner = startRunner({
      prisma: prisma!,
      pollMs: 20,
      handlers: {
        ADMIN_NOTIFY: async () => {
          throw new RetryableError("busy", 90_000);
        },
      },
    });
    await waitFor(async () => (await prisma!.job.findUniqueOrThrow({ where: { id: job.id } })).status === "PENDING" && (await prisma!.job.findUniqueOrThrow({ where: { id: job.id } })).attempts === 1);
    await runner.stop();
    const stored = await prisma!.job.findUniqueOrThrow({ where: { id: job.id } });
    expect(stored.status).toBe("PENDING");
    expect(stored.attempts).toBe(1);
    expect(stored.lastError).toBe("busy");
    expect(stored.runAt.getTime()).toBeGreaterThan(Date.now() + 80_000);
    expect(stored.runAt.getTime()).toBeLessThan(Date.now() + 95_000);
  });

  it("marks a job dead after the eighth attempt and alerts with ids only", async () => {
    const email = `secret.person.${randomUUID()}@example.com`;
    const lead = await createLead(email);
    const job = await createJob(lead.id, "USER_CONFIRMATION", { attempts: 7 });
    const dead: string[] = [];
    const lines: string[] = [];
    const runner = startRunner({
      prisma: prisma!,
      pollMs: 20,
      handlers: {
        USER_CONFIRMATION: async () => {
          throw new Error(email);
        },
      },
      onDead: (claimed) => dead.push(claimed.id),
      log: {
        info: (data, message) => lines.push(JSON.stringify({ ...data, message })),
        error: (data, message) => lines.push(JSON.stringify({ ...data, message })),
      },
    });
    await waitFor(async () => (await prisma!.job.findUniqueOrThrow({ where: { id: job.id } })).status === "DEAD");
    await runner.stop();
    const stored = await prisma!.job.findUniqueOrThrow({ where: { id: job.id } });
    expect(stored.attempts).toBe(8);
    expect(stored.lastError).toBe("job failed");
    expect(stored.lastError).not.toContain(email);
    expect(dead).toEqual([job.id]);
    expect(lines.join("\n")).not.toContain(email);
    expect(lines.join("\n")).toContain(job.id);
  });

  it("stops immediately on a permanent failure", async () => {
    const lead = await createLead();
    const job = await createJob(lead.id, "ADMIN_NOTIFY");
    const runner = startRunner({
      prisma: prisma!,
      pollMs: 20,
      handlers: {
        ADMIN_NOTIFY: async () => {
          throw new PermanentError("rejected");
        },
      },
    });
    await waitFor(async () => (await prisma!.job.findUniqueOrThrow({ where: { id: job.id } })).status === "DEAD");
    await runner.stop();
    const stored = await prisma!.job.findUniqueOrThrow({ where: { id: job.id } });
    expect(stored.attempts).toBe(1);
    expect(stored.lastError).toBe("rejected");
  });

  it("returns a stuck processing job to the queue", async () => {
    const lead = await createLead();
    const stuck = await createJob(lead.id, "ADMIN_NOTIFY", {
      status: "PROCESSING",
      attempts: 2,
      lockedAt: new Date(Date.now() - 6 * 60 * 1000),
    });
    const fresh = await createJob(lead.id, "USER_CONFIRMATION", {
      status: "PROCESSING",
      attempts: 1,
      lockedAt: new Date(),
    });
    expect(await reapStuck(prisma!)).toBe(1);
    const stuckRow = await prisma!.job.findUniqueOrThrow({ where: { id: stuck.id } });
    const freshRow = await prisma!.job.findUniqueOrThrow({ where: { id: fresh.id } });
    expect(stuckRow.status).toBe("PENDING");
    expect(stuckRow.lockedAt).toBeNull();
    expect(stuckRow.attempts).toBe(2);
    expect(freshRow.status).toBe("PROCESSING");
  });

  it("does not let two workers claim the same job", async () => {
    const lead = await createLead();
    const only = await createJob(lead.id, "ADMIN_NOTIFY");
    const [first, second] = await Promise.all([
      claimJob(prisma!, ["ADMIN_NOTIFY", "USER_CONFIRMATION"]),
      claimJob(prisma!, ["ADMIN_NOTIFY", "USER_CONFIRMATION"]),
    ]);
    const claimed = [first, second].filter((job) => job !== null);
    expect(claimed).toHaveLength(1);
    expect(claimed[0]?.id).toBe(only.id);
    expect(claimed[0]?.attempts).toBe(1);

    const other = await createLead();
    const left = await createJob(other.id, "USER_CONFIRMATION");
    const right = await createJob(other.id, "EXCEL_SYNC");
    const general = await claimJob(prisma!, ["USER_CONFIRMATION", "ADMIN_NOTIFY"]);
    const excel = await claimJob(prisma!, ["EXCEL_SYNC"]);
    expect(general?.id).toBe(left.id);
    expect(excel?.id).toBe(right.id);
    expect(await claimJob(prisma!, ["USER_CONFIRMATION", "ADMIN_NOTIFY"])).toBeNull();
    expect(await claimJob(prisma!, ["EXCEL_SYNC"])).toBeNull();
  });

  it("runs three general jobs at a time and one excel job", async () => {
    const general = await Promise.all([1, 2, 3, 4].map(async () => createJob((await createLead()).id, "ADMIN_NOTIFY")));
    const excel = await Promise.all([1, 2].map(async () => createJob((await createLead()).id, "EXCEL_SYNC")));
    let generalActive = 0;
    let generalMax = 0;
    let excelActive = 0;
    let excelMax = 0;
    let releaseGeneral: () => void = () => {};
    let releaseExcel: () => void = () => {};
    const generalGate = new Promise<void>((resolve) => {
      releaseGeneral = resolve;
    });
    const excelGate = new Promise<void>((resolve) => {
      releaseExcel = resolve;
    });
    const hold = (kind: "general" | "excel"): JobHandler => async () => {
      if (kind === "general") {
        generalActive += 1;
        generalMax = Math.max(generalMax, generalActive);
        await generalGate;
        generalActive -= 1;
      } else {
        excelActive += 1;
        excelMax = Math.max(excelMax, excelActive);
        await excelGate;
        excelActive -= 1;
      }
    };
    const runner = startRunner({
      prisma: prisma!,
      pollMs: 20,
      handlers: { ADMIN_NOTIFY: hold("general"), EXCEL_SYNC: hold("excel") },
    });
    await waitFor(() => generalMax === 3 && excelMax === 1);
    const pendingGeneral = await prisma!.job.count({
      where: { id: { in: general.map((job) => job.id) }, status: "PENDING" },
    });
    expect(pendingGeneral).toBe(1);
    releaseGeneral();
    releaseExcel();
    await waitFor(async () => {
      const done = await prisma!.job.count({
        where: { id: { in: [...general, ...excel].map((job) => job.id) }, status: "DONE" },
      });
      return done === general.length + excel.length;
    });
    await runner.stop();
    expect(generalMax).toBe(3);
    expect(excelMax).toBe(1);
  });

  it("finishes the current job on shutdown and does not claim another", async () => {
    const lead = await createLead();
    const current = await createJob(lead.id, "USER_CONFIRMATION");
    let release: () => void = () => {};
    const gate = new Promise<void>((resolve) => {
      release = resolve;
    });
    const runner = startRunner({
      prisma: prisma!,
      pollMs: 20,
      handlers: {
        USER_CONFIRMATION: async () => {
          await gate;
        },
      },
    });
    await waitFor(async () => (await prisma!.job.findUniqueOrThrow({ where: { id: current.id } })).status === "PROCESSING");
    const stopping = runner.stop();
    const next = await createJob(lead.id, "ADMIN_NOTIFY");
    release();
    await stopping;
    expect((await prisma!.job.findUniqueOrThrow({ where: { id: current.id } })).status).toBe("DONE");
    await new Promise((resolve) => setTimeout(resolve, 50));
    expect((await prisma!.job.findUniqueOrThrow({ where: { id: next.id } })).status).toBe("PENDING");
  });
});
