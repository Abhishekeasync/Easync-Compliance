import { execFile } from "node:child_process";
import { randomUUID } from "node:crypto";
import { createRequire } from "node:module";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { promisify } from "node:util";
import { PrismaClient } from "@prisma/client";
import { MySqlContainer, type StartedMySqlContainer } from "@testcontainers/mysql";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import type { LightMyRequestResponse } from "fastify";
import { buildApp } from "./app";
import type { CaptchaResult, CaptchaVerifier } from "./captcha";
import { hashIp } from "./ipHash";

const exec = promisify(execFile);
const apiRoot = join(dirname(fileURLToPath(import.meta.url)), "..");
const pepper = "local-test-pepper-1";

const captcha: CaptchaVerifier = {
  async verify(token): Promise<CaptchaResult> {
    if (token === "bad") return "fail";
    if (token === "down") return "unavailable";
    return "pass";
  },
};

function leadBody(overrides: Record<string, string> = {}) {
  return {
    name: "Jane Carter",
    email: `jane.${randomUUID()}@company.com`,
    designation: "CEO",
    company: "Acme",
    phone: "650-253-0000",
    country: "US",
    industry: "",
    industryOther: "",
    need: "Set up an LLP",
    clientEventId: randomUUID(),
    captchaToken: "token",
    attribution: {
      utmSource: "google",
      utmMedium: "cpc",
      utmCampaign: "india",
      utmTerm: "subsidiary",
      utmContent: "ad1",
      gclid: "g123",
      fbclid: "f123",
      referrer: "https://ads.example/landing",
      landingUrl: "http://localhost:3000/?utm_source=google",
    },
    ...overrides,
  };
}

function flagsOf(value: unknown) {
  return value && typeof value === "object" && !Array.isArray(value) ? (value as Record<string, unknown>) : {};
}

describe("POST /v1/leads", () => {
  let container: StartedMySqlContainer | undefined;
  let prisma: PrismaClient | undefined;
  let app: Awaited<ReturnType<typeof buildApp>> | undefined;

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
    app = await buildApp({
      corsOrigins: ["http://localhost:3000", "http://127.0.0.1:3000"],
      ipHashPepper: pepper,
      prisma,
      captcha,
    });
    await app.ready();
  });

  afterAll(async () => {
    await app?.close();
    await prisma?.$disconnect();
    await container?.stop();
  });

  async function post(ip: string, body: Record<string, unknown>): Promise<LightMyRequestResponse> {
    return await app!.inject({
      method: "POST",
      url: "/v1/leads",
      payload: body,
      remoteAddress: ip,
      headers: { "content-type": "application/json" },
    });
  }

  it("stores a lead, hashes the IP, and queues the three jobs", async () => {
    const body = leadBody();
    const response = await post("203.0.113.10", body);
    expect(response.statusCode).toBe(201);
    const id = response.json().id as string;
    const lead = await prisma!.lead.findUniqueOrThrow({ where: { id }, include: { jobs: true } });
    expect(lead.email).toBe(body.email);
    expect(lead.phoneE164).toBe("+16502530000");
    expect(lead.industry).toBeNull();
    expect(lead.ipHash).toBe(hashIp("203.0.113.10", pepper));
    expect(lead.ipHash).not.toContain("203.0.113.10");
    expect(lead.utmSource).toBe("google");
    expect(lead.gclid).toBe("g123");
    expect(lead.landingUrl).toBe("http://localhost:3000/?utm_source=google");
    expect(lead.jobs.map((job) => job.type).sort()).toEqual(["ADMIN_NOTIFY", "EXCEL_SYNC", "USER_CONFIRMATION"]);
    expect(lead.jobs.every((job) => job.status === "PENDING" && job.attempts === 0)).toBe(true);
  });

  it("returns the existing id without checking captcha again", async () => {
    const body = leadBody();
    const first = await post("203.0.113.11", body);
    const second = await post("203.0.113.11", { ...body, captchaToken: "bad", name: "Someone Else" });
    expect(first.statusCode).toBe(201);
    expect(second.statusCode).toBe(200);
    expect(second.json().id).toBe(first.json().id);
    expect(await prisma!.lead.count({ where: { clientEventId: body.clientEventId as string } })).toBe(1);
  });

  it("stores a repeat without a user-confirmation job", async () => {
    const email = `repeat.${randomUUID()}@company.com`;
    const first = await post("203.0.113.12", leadBody({ email }));
    const second = await post("203.0.113.13", leadBody({ email }));
    expect(second.statusCode).toBe(201);
    const lead = await prisma!.lead.findUniqueOrThrow({
      where: { id: second.json().id as string },
      include: { jobs: true },
    });
    expect(flagsOf(lead.flags).repeatOf).toBe(first.json().id);
    expect(lead.jobs.map((job) => job.type).sort()).toEqual(["ADMIN_NOTIFY", "EXCEL_SYNC"]);
  });

  it("still confirms a submission when the previous one is older than a day", async () => {
    const email = `old.${randomUUID()}@company.com`;
    const previous = await prisma!.lead.create({
      data: {
        clientEventId: randomUUID(),
        name: "Old Lead",
        email,
        designation: "CEO",
        company: "Acme",
        country: "US",
        need: "Set up an LLP",
        createdAt: new Date(Date.now() - 25 * 60 * 60 * 1000),
        flags: {},
      },
    });
    const response = await post("203.0.113.14", leadBody({ email }));
    const lead = await prisma!.lead.findUniqueOrThrow({
      where: { id: response.json().id as string },
      include: { jobs: true },
    });
    expect(flagsOf(lead.flags).repeatOf).toBeUndefined();
    expect(lead.jobs.map((job) => job.type)).toContain("USER_CONFIRMATION");
    expect(lead.id).not.toBe(previous.id);
  });

  it("rejects a sixth stored lead for the same email within an hour", async () => {
    const email = `cap.${randomUUID()}@company.com`;
    for (let index = 0; index < 5; index += 1) {
      const response = await post(`203.0.113.${20 + index}`, leadBody({ email }));
      expect(response.statusCode).toBe(201);
    }
    const blocked = await post("203.0.113.29", leadBody({ email }));
    expect(blocked.statusCode).toBe(429);
    expect(blocked.json()).toEqual({ error: { code: "RATE_LIMITED" } });
    expect(Number(blocked.headers["retry-after"])).toBeGreaterThan(0);
    expect(await prisma!.lead.count({ where: { email } })).toBe(5);
  });

  it("flags free and disposable addresses", async () => {
    const free = await post("203.0.113.30", leadBody({ email: `person.${randomUUID()}@gmail.com` }));
    const disposable = await post("203.0.113.31", leadBody({ email: `person.${randomUUID()}@mailinator.com` }));
    const freeLead = await prisma!.lead.findUniqueOrThrow({ where: { id: free.json().id as string } });
    const disposableLead = await prisma!.lead.findUniqueOrThrow({ where: { id: disposable.json().id as string } });
    expect(flagsOf(freeLead.flags).freeEmail).toBe(true);
    expect(flagsOf(disposableLead.flags).disposable).toBe(true);
  });

  it("rejects a failed captcha and stores nothing", async () => {
    const body = leadBody({ captchaToken: "bad" });
    const response = await post("203.0.113.32", body);
    expect(response.statusCode).toBe(400);
    expect(response.json()).toEqual({ error: { code: "CAPTCHA_FAILED" } });
    expect(await prisma!.lead.count({ where: { clientEventId: body.clientEventId as string } })).toBe(0);
  });

  it("stores the lead when captcha cannot be reached", async () => {
    const response = await post("203.0.113.33", leadBody({ captchaToken: "down" }));
    expect(response.statusCode).toBe(201);
    const lead = await prisma!.lead.findUniqueOrThrow({ where: { id: response.json().id as string } });
    expect(flagsOf(lead.flags).captchaUnverified).toBe(true);
  });

  it("returns field errors without storing a row", async () => {
    const body = leadBody({ company: " ", country: "United States" });
    const response = await post("203.0.113.34", body);
    expect(response.statusCode).toBe(422);
    expect(response.json().error.code).toBe("VALIDATION_ERROR");
    expect(response.json().error.fields.company).toBe("Please enter your company.");
    expect(response.json().error.fields.country).toBe("Please select a country.");
    expect(await prisma!.lead.count({ where: { clientEventId: body.clientEventId as string } })).toBe(0);
  });

  it("rejects honeypot submissions without storing a row", async () => {
    const body = { ...leadBody(), companyWebsite: "https://bot.example" };
    const response = await post("203.0.113.35", body);
    expect(response.statusCode).toBe(422);
    expect(response.json().error.code).toBe("VALIDATION_ERROR");
    expect(response.json().error.fields.email).toBe("Please enter a valid email.");
    expect(await prisma!.lead.count({ where: { clientEventId: body.clientEventId as string } })).toBe(0);
  });

  it("limits a single address to 10 requests a minute", async () => {
    const ip = "203.0.113.40";
    for (let index = 0; index < 10; index += 1) {
      const response = await post(ip, leadBody());
      expect(response.statusCode).toBe(201);
    }
    const blocked = await post(ip, leadBody());
    expect(blocked.statusCode).toBe(429);
    expect(blocked.json().error.code).toBe("RATE_LIMITED");
    expect(Number(blocked.headers["retry-after"])).toBeGreaterThan(0);
  });

  it("rejects an oversized body", async () => {
    const response = await app!.inject({
      method: "POST",
      url: "/v1/leads",
      remoteAddress: "203.0.113.41",
      headers: { "content-type": "application/json" },
      payload: JSON.stringify({ name: "a".repeat(20000) }),
    });
    expect(response.statusCode).toBe(413);
    expect(response.json()).toEqual({ error: { code: "PAYLOAD_TOO_LARGE" } });
  });

  it("allows the local site and refuses another origin", async () => {
    const allowed = await app!.inject({
      method: "OPTIONS",
      url: "/v1/leads",
      headers: { origin: "http://localhost:3000", "access-control-request-method": "POST" },
    });
    const refused = await app!.inject({
      method: "OPTIONS",
      url: "/v1/leads",
      headers: { origin: "https://evil.example", "access-control-request-method": "POST" },
    });
    expect(allowed.headers["access-control-allow-origin"]).toBe("http://localhost:3000");
    expect(refused.headers["access-control-allow-origin"]).toBeUndefined();
  });

  it("does not write the name, email, or raw IP into the log", async () => {
    const lines: string[] = [];
    const logged = await buildApp({
      corsOrigins: ["http://localhost:3000"],
      ipHashPepper: pepper,
      prisma: prisma!,
      captcha,
      logStream: { write: (message) => lines.push(message) },
    });
    const body = leadBody({ name: "Secret Person", email: `secret.person.${randomUUID()}@example.com` });
    const response = await logged.inject({
      method: "POST",
      url: "/v1/leads",
      payload: body,
      remoteAddress: "198.51.100.23",
      headers: { "content-type": "application/json" },
    });
    await logged.close();
    expect(response.statusCode).toBe(201);
    const output = lines.join("\n");
    expect(output).toContain(response.json().id as string);
    expect(output).not.toContain("Secret Person");
    expect(output).not.toContain(body.email as string);
    expect(output).not.toContain("198.51.100.23");
  });

  it("enforces the industry Other check in MySQL", async () => {
    const base = {
      name: "Jane Carter",
      email: `check.${randomUUID()}@company.com`,
      designation: "CEO",
      company: "Acme",
      country: "US",
      need: "Set up an LLP",
      flags: {},
    };
    const open = await prisma!.lead.create({ data: { ...base, clientEventId: randomUUID(), industry: null } });
    expect(open.industry).toBeNull();
    await expect(
      prisma!.lead.create({ data: { ...base, clientEventId: randomUUID(), industry: "Other", industryOther: null } }),
    ).rejects.toThrow(/3819|lead_industry_other_check/);
    await expect(
      prisma!.lead.create({ data: { ...base, clientEventId: randomUUID(), industry: "Other", industryOther: "   " } }),
    ).rejects.toThrow(/3819|lead_industry_other_check/);
  });
});
