import cors from "@fastify/cors";
import helmet from "@fastify/helmet";
import rateLimit from "@fastify/rate-limit";
import { leadRequestSchema } from "@easync/shared";
import Fastify, { type FastifyInstance } from "fastify";
import type { ZodError } from "zod";
import type { PrismaClient } from "@prisma/client";
import type { CaptchaVerifier } from "./captcha";
import { hashIp } from "./ipHash";
import { ingestLead } from "./ingest";

const BODY_LIMIT = 16 * 1024;

export type AppOptions = {
  corsOrigins: string[];
  ipHashPepper: string;
  prisma: PrismaClient;
  captcha: CaptchaVerifier;
  logStream?: { write(message: string): void };
};

export function validationFields(error: ZodError) {
  const fields: Record<string, string> = {};
  for (const issue of error.issues) {
    const key = issue.path.map(String).join(".");
    if (key && !fields[key]) fields[key] = issue.message;
  }
  return fields;
}

export async function buildApp(options: AppOptions): Promise<FastifyInstance> {
  const app = Fastify({
    bodyLimit: BODY_LIMIT,
    logger: {
      level: "info",
      ...(options.logStream ? { stream: options.logStream } : {}),
      redact: {
        paths: ["req.headers", "req.body", "req.remoteAddress", "req.ip", "res.headers"],
        censor: "[redacted]",
      },
    },
  });

  await app.register(helmet);
  await app.register(cors, { origin: options.corsOrigins });
  await app.register(rateLimit, { global: false });

  app.get("/healthz", async () => ({ ok: true }));
  app.get("/readyz", async (_request, reply) => {
    try {
      await options.prisma.$queryRaw`SELECT 1`;
      return { ok: true };
    } catch {
      return reply.code(503).send({ ok: false });
    }
  });

  app.setErrorHandler((error, request, reply) => {
    const status = typeof error === "object" && error && "statusCode" in error && typeof error.statusCode === "number"
      ? error.statusCode
      : 500;
    if (status === 429) {
      return reply.code(429).send({ error: { code: "RATE_LIMITED" } });
    }
    if (status === 413) {
      return reply.code(413).send({ error: { code: "PAYLOAD_TOO_LARGE" } });
    }
    if (status === 400) {
      return reply.code(400).send({ error: { code: "VALIDATION_ERROR" } });
    }
    request.log.error({ requestId: request.id }, "request failed");
    return reply.code(500).send({ error: { code: "INTERNAL" } });
  });

  app.post(
    "/v1/leads",
    {
      config: {
        rateLimit: { max: 10, timeWindow: "1 minute" },
      },
    },
    async (request, reply) => {
      const parsed = leadRequestSchema.safeParse(request.body);
      if (!parsed.success) {
        return reply.code(422).send({ error: { code: "VALIDATION_ERROR", fields: validationFields(parsed.error) } });
      }

      const existing = await options.prisma.lead.findUnique({
        where: { clientEventId: parsed.data.clientEventId },
        select: { id: true },
      });
      if (existing) {
        request.log.info({ requestId: request.id, leadId: existing.id }, "lead stored");
        return reply.code(200).send({ id: existing.id });
      }

      const ip = request.ip;
      let captchaUnverified = false;
      if (parsed.data.captchaToken) {
        const captcha = await options.captcha.verify(parsed.data.captchaToken, ip);
        if (captcha === "fail") {
          return reply.code(400).send({ error: { code: "CAPTCHA_FAILED" } });
        }
        captchaUnverified = captcha === "unavailable";
      } else {
        captchaUnverified = true;
      }

      const result = await ingestLead(
        options.prisma,
        parsed.data,
        ip ? hashIp(ip, options.ipHashPepper) : null,
        captchaUnverified,
      );

      if (result.kind === "rate_limited") {
        reply.header("Retry-After", String(result.retryAfterSeconds));
        return reply.code(429).send({ error: { code: "RATE_LIMITED" } });
      }

      request.log.info({ requestId: request.id, leadId: result.id }, "lead stored");
      return reply.code(result.kind === "created" ? 201 : 200).send({ id: result.id });
    },
  );

  return app;
}
