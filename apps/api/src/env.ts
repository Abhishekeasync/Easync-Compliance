import { z } from "zod";

const envSchema = z.object({
  DATABASE_URL: z.string().min(1),
  PORT: z.coerce.number().int().positive().default(3001),
  CORS_ORIGINS: z
    .string()
    .optional()
    .transform((value) =>
      (value ?? "http://localhost:3000,http://127.0.0.1:3000")
        .split(",")
        .map((origin) => origin.trim())
        .filter(Boolean),
    ),
  IP_HASH_PEPPER: z.string().min(16),
  TURNSTILE_SECRET_KEY: z.string().min(1),
  EMAIL_TRANSPORT: z.enum(["off", "resend"]).default("off"),
  RESEND_API_KEY: z.string().optional().default(""),
  EMAIL_FROM: z.string().optional().default(""),
  ADMIN_EMAILS: z.string().optional().default(""),
  EXCEL_TRANSPORT: z.enum(["off", "graph"]).default("off"),
  GRAPH_TENANT_ID: z.string().optional().default(""),
  GRAPH_CLIENT_ID: z.string().optional().default(""),
  GRAPH_CLIENT_SECRET: z.string().optional().default(""),
  GRAPH_DRIVE_ID: z.string().optional().default(""),
  GRAPH_ITEM_ID: z.string().optional().default(""),
  GRAPH_TABLE_NAME: z.string().optional().default(""),
}).superRefine((value, ctx) => {
  if (value.EMAIL_TRANSPORT === "resend") {
    if (value.RESEND_API_KEY.trim() === "") issue(ctx, "RESEND_API_KEY");
    if (!value.EMAIL_FROM.includes("@") || /[\r\n]/.test(value.EMAIL_FROM)) issue(ctx, "EMAIL_FROM");
    if (adminEmails(value.ADMIN_EMAILS).length === 0) issue(ctx, "ADMIN_EMAILS");
  }
  if (value.EXCEL_TRANSPORT === "graph") {
    for (const field of ["GRAPH_TENANT_ID", "GRAPH_CLIENT_ID", "GRAPH_CLIENT_SECRET", "GRAPH_DRIVE_ID", "GRAPH_ITEM_ID", "GRAPH_TABLE_NAME"] as const) {
      if (!present(value[field])) issue(ctx, field);
    }
  }
});

function issue(ctx: z.RefinementCtx, path: string) {
  ctx.addIssue({ code: z.ZodIssueCode.custom, path: [path], message: "required" });
}

const emailAddress = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function adminEmails(value: string) {
  return value
    .split(",")
    .map((email) => email.trim())
    .filter((email) => emailAddress.test(email));
}

export function emailSettings(env: Env) {
  if (env.EMAIL_TRANSPORT !== "resend") return null;
  return {
    apiKey: env.RESEND_API_KEY,
    from: env.EMAIL_FROM,
    adminEmails: adminEmails(env.ADMIN_EMAILS),
  };
}

function present(value: string) {
  return value.trim() !== "" && !/[\r\n]/.test(value);
}

export function excelSettings(env: Env) {
  if (env.EXCEL_TRANSPORT !== "graph") return null;
  return {
    tenantId: env.GRAPH_TENANT_ID,
    clientId: env.GRAPH_CLIENT_ID,
    clientSecret: env.GRAPH_CLIENT_SECRET,
    driveId: env.GRAPH_DRIVE_ID,
    itemId: env.GRAPH_ITEM_ID,
    tableName: env.GRAPH_TABLE_NAME,
  };
}

export type Env = z.infer<typeof envSchema>;

export function loadEnv(source: NodeJS.ProcessEnv = process.env): Env {
  const parsed = envSchema.safeParse(source);
  if (!parsed.success) {
    const fields = parsed.error.issues.map((issue) => issue.path.join(".")).join(", ");
    throw new Error(`Invalid environment: ${fields}`);
  }
  return parsed.data;
}
