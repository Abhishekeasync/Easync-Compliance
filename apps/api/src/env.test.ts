import { describe, expect, it } from "vitest";
import { excelSettings, loadEnv } from "./env";

const base = {
  DATABASE_URL: "mysql://easync:easync@127.0.0.1:3308/easync",
  IP_HASH_PEPPER: "local-test-pepper-1",
  TURNSTILE_SECRET_KEY: "test-secret",
};

describe("loadEnv", () => {
  it("defaults the port and the local site origins", () => {
    const env = loadEnv(base);
    expect(env.DATABASE_URL).toBe(base.DATABASE_URL);
    expect(env.PORT).toBe(3001);
    expect(env.CORS_ORIGINS).toEqual(["http://localhost:3000", "http://127.0.0.1:3000"]);
  });

  it("accepts an explicit port", () => {
    expect(loadEnv({ ...base, PORT: "4000" }).PORT).toBe(4000);
  });

  it("fails when a required value is missing or too short", () => {
    expect(() => loadEnv({ ...base, DATABASE_URL: undefined })).toThrow(/DATABASE_URL/);
    expect(() => loadEnv({ ...base, IP_HASH_PEPPER: "short" })).toThrow(/IP_HASH_PEPPER/);
  });

  it("leaves mail unconfigured unless Resend is selected", () => {
    expect(loadEnv(base).EMAIL_TRANSPORT).toBe("off");
  });

  it("requires a from-address, a key, and at least one admin when Resend is on", () => {
    expect(() => loadEnv({ ...base, EMAIL_TRANSPORT: "resend" })).toThrow(/RESEND_API_KEY/);
    const env = loadEnv({
      ...base,
      EMAIL_TRANSPORT: "resend",
      RESEND_API_KEY: "re_test",
      EMAIL_FROM: "Easync Compliances <consult@easync.example>",
      ADMIN_EMAILS: "advisor@easync.example, second@easync.example",
    });
    expect(env.ADMIN_EMAILS).toContain("advisor@easync.example");
  });

  it("leaves the workbook unconfigured unless Graph is selected", () => {
    expect(loadEnv(base).EXCEL_TRANSPORT).toBe("off");
    expect(excelSettings(loadEnv(base))).toBeNull();
  });

  it("requires the workbook ids and the app secret when Graph is on", () => {
    expect(() => loadEnv({ ...base, EXCEL_TRANSPORT: "graph" })).toThrow(/GRAPH_TENANT_ID/);
    const env = loadEnv({
      ...base,
      EXCEL_TRANSPORT: "graph",
      GRAPH_TENANT_ID: "tenant",
      GRAPH_CLIENT_ID: "client",
      GRAPH_CLIENT_SECRET: "secret",
      GRAPH_DRIVE_ID: "drive",
      GRAPH_ITEM_ID: "item",
      GRAPH_TABLE_NAME: "Compliance_Leads",
    });
    expect(excelSettings(env)?.tableName).toBe("Compliance_Leads");
  });
});
