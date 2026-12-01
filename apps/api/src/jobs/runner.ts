import type { PrismaClient } from "@prisma/client";
import { claimJob, completeJob, failJob, reapStuck, type ClaimedJob } from "./queue";
import { PermanentError } from "./errors";

export const GENERAL_JOB_TYPES = ["USER_CONFIRMATION", "ADMIN_NOTIFY"] as const;
export const EXCEL_JOB_TYPE = "EXCEL_SYNC";
export const GENERAL_CONCURRENCY = 3;
export const EXCEL_CONCURRENCY = 1;

export type JobHandler = (job: ClaimedJob) => Promise<void>;

export type RunnerLog = {
  info(data: Record<string, string>, message: string): void;
  error(data: Record<string, string>, message: string): void;
};

export type RunnerOptions = {
  prisma: PrismaClient;
  handlers: Partial<Record<string, JobHandler>>;
  pollMs?: number;
  onDead?: (job: ClaimedJob) => void;
  log?: RunnerLog;
};

export function startRunner(options: RunnerOptions) {
  const pollMs = options.pollMs ?? 1000;
  const controller = new AbortController();
  const generalTypes = GENERAL_JOB_TYPES.filter((type) => options.handlers[type]);
  const excelTypes = options.handlers[EXCEL_JOB_TYPE] ? [EXCEL_JOB_TYPE] : [];
  const loops = [
    runLoop(options, generalTypes, GENERAL_CONCURRENCY, pollMs, controller.signal, true),
    runLoop(options, excelTypes, EXCEL_CONCURRENCY, pollMs, controller.signal, false),
  ];
  return {
    async stop() {
      controller.abort();
      await Promise.all(loops);
    },
  };
}

async function runLoop(
  options: RunnerOptions,
  types: readonly string[],
  concurrency: number,
  pollMs: number,
  signal: AbortSignal,
  reap: boolean,
) {
  const inflight = new Set<Promise<void>>();
  while (!signal.aborted) {
    if (reap) {
      try {
        await reapStuck(options.prisma);
      } catch {
        options.log?.error({}, "reaper failed");
      }
    }
    while (!signal.aborted && inflight.size < concurrency && types.length > 0) {
      let job: ClaimedJob | null = null;
      try {
        job = await claimJob(options.prisma, types);
      } catch {
        options.log?.error({}, "job claim failed");
        break;
      }
      if (!job) break;
      const claimed = job;
      const tracked = execute(options, claimed).finally(() => {
        inflight.delete(tracked);
      });
      inflight.add(tracked);
    }
    if (signal.aborted) break;
    if (inflight.size > 0) await Promise.race(inflight);
    else await sleep(pollMs, signal);
  }
  await Promise.all(inflight);
}

async function execute(options: RunnerOptions, job: ClaimedJob) {
  const fields = { jobId: job.id, leadId: job.leadId, type: job.type };
  try {
    const handler = options.handlers[job.type];
    if (!handler) throw new PermanentError("no handler");
    await handler(job);
    await completeJob(options.prisma, job);
    options.log?.info(fields, "job done");
  } catch (error) {
    const dead = await failJob(options.prisma, job, error);
    if (dead) {
      options.log?.error(fields, "job dead");
      options.onDead?.(job);
    }
  }
}

function sleep(ms: number, signal: AbortSignal) {
  return new Promise<void>((resolve) => {
    const timer = setTimeout(() => {
      signal.removeEventListener("abort", finish);
      resolve();
    }, ms);
    const finish = () => {
      clearTimeout(timer);
      signal.removeEventListener("abort", finish);
      resolve();
    };
    if (signal.aborted) finish();
    else signal.addEventListener("abort", finish, { once: true });
  });
}
