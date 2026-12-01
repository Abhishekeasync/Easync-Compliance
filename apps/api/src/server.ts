import { buildApp } from "./app";
import { turnstileVerifier } from "./captcha";
import { prisma } from "./db";
import { loadEnv } from "./env";

const env = loadEnv();
const app = await buildApp({
  corsOrigins: env.CORS_ORIGINS,
  ipHashPepper: env.IP_HASH_PEPPER,
  prisma,
  captcha: turnstileVerifier(env.TURNSTILE_SECRET_KEY),
});

const close = async () => {
  await app.close();
  await prisma.$disconnect();
  process.exit(0);
};

process.on("SIGINT", () => {
  void close();
});
process.on("SIGTERM", () => {
  void close();
});

await app.listen({ port: env.PORT, host: "0.0.0.0" });
