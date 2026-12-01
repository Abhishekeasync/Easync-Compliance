import { Prisma, type PrismaClient } from "@prisma/client";
import { retryDelayMs } from "./backoff";
import { errorCode, PermanentError, RetryableError } from "./errors";

export const MAX_ATTEMPTS = 8;
export const STUCK_AFTER_MS = 5 * 60 * 1000;

export type ClaimedJob = {
  id: string;
  leadId: string;
  type: string;
  attempts: number;
};

export async function claimJob(
  prisma: PrismaClient,
  types: readonly string[],
  now = new Date(),
): Promise<ClaimedJob | null> {
  if (types.length === 0) return null;
  return prisma.$transaction(async (tx) => {
    const rows = await tx.$queryRaw<Array<{ id: string }>>`
      SELECT id FROM ${Prisma.raw("`job`")}
      WHERE status = 'PENDING'
        AND run_at <= ${now}
        AND type IN (${Prisma.join([...types])})
      ORDER BY run_at ASC, id ASC
      LIMIT 1
      FOR UPDATE SKIP LOCKED
    `;
    const id = rows[0]?.id;
    if (!id) return null;
    return tx.job.update({
      where: { id },
      data: {
        status: "PROCESSING",
        lockedAt: now,
        attempts: { increment: 1 },
      },
      select: { id: true, leadId: true, type: true, attempts: true },
    });
  });
}

export async function completeJob(prisma: PrismaClient, job: ClaimedJob) {
  await prisma.job.updateMany({
    where: { id: job.id, status: "PROCESSING", attempts: job.attempts },
    data: { status: "DONE", lockedAt: null, lastError: null },
  });
}

export async function failJob(prisma: PrismaClient, job: ClaimedJob, error: unknown, now = new Date()) {
  const permanent = error instanceof PermanentError;
  const dead = permanent || job.attempts >= MAX_ATTEMPTS;
  const retryAfterMs = error instanceof RetryableError ? error.retryAfterMs : undefined;
  const result = await prisma.job.updateMany({
    where: { id: job.id, status: "PROCESSING", attempts: job.attempts },
    data: dead
      ? { status: "DEAD", lockedAt: null, lastError: errorCode(error) }
      : {
          status: "PENDING",
          lockedAt: null,
          lastError: errorCode(error),
          runAt: new Date(now.getTime() + retryDelayMs(job.attempts, retryAfterMs)),
        },
  });
  return result.count > 0 && dead;
}

export async function reapStuck(prisma: PrismaClient, now = new Date()) {
  const result = await prisma.job.updateMany({
    where: {
      status: "PROCESSING",
      lockedAt: { lt: new Date(now.getTime() - STUCK_AFTER_MS) },
    },
    data: { status: "PENDING", lockedAt: null, runAt: now },
  });
  return result.count;
}
