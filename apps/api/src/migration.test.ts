import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const sql = readFileSync(
  join(dirname(fileURLToPath(import.meta.url)), "../prisma/migrations/20261130133000_init/migration.sql"),
  "utf8",
);

describe("init migration", () => {
  it("creates utf8mb4 lead and job tables and the Other check", () => {
    expect(sql).toContain("utf8mb4_unicode_ci");
    expect(sql).toContain("`lead`");
    expect(sql).toContain("`job`");
    expect(sql).toContain("lead_industry_other_check");
    expect(sql).toContain("`industry` <> 'Other'");
    expect(sql).toContain("CHAR_LENGTH(TRIM(`industry_other`)) > 0");
    expect(sql).not.toContain("'other'");
  });
});
