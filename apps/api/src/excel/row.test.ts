import { describe, expect, it } from "vitest";
import { SHEET_HEADERS, toSheetValues, type SheetLead } from "./row";
import { sanitizeCell } from "./sanitize";

const lead: SheetLead = {
  id: "lead-1",
  createdAt: new Date("2026-11-30T09:30:00.000Z"),
  name: "Jane Carter",
  email: "jane@company.com",
  designation: "CEO",
  company: "=HYPERLINK(\"http://evil\")",
  country: "US",
  phoneE164: "+16502530000",
  need: "Set up an LLP",
  industry: "Manufacturing",
  industryOther: null,
};

describe("sheet rows", () => {
  it("prefixes a formula character and leaves ordinary text alone", () => {
    expect(sanitizeCell("=1+1")).toBe("'=1+1");
    expect(sanitizeCell("+1")).toBe("'+1");
    expect(sanitizeCell("-1")).toBe("'-1");
    expect(sanitizeCell("@cmd")).toBe("'@cmd");
    expect(sanitizeCell("\t1")).toBe("'\t1");
    expect(sanitizeCell("\r1")).toBe("'\r1");
    expect(sanitizeCell("Acme")).toBe("Acme");
    expect(sanitizeCell("")).toBe("");
  });

  it("maps a lead onto the table headers without the IP hash", () => {
    const values = toSheetValues(lead);
    expect(Object.keys(values)).toEqual([...SHEET_HEADERS]);
    expect(values["Lead ID"]).toBe("lead-1");
    expect(values.Status).toBe("new");
    expect(values["Submitted at"]).toBe("2026-11-30T09:30:00.000Z");
    expect(values.Country).toBe("US");
    expect(values.Phone).toBe("'+16502530000");
    expect(values.Company).toBe("'=HYPERLINK(\"http://evil\")");
    expect(values.Industry).toBe("Manufacturing");
    expect(values["Industry other"]).toBe("");
    expect(JSON.stringify(values)).not.toContain("ip-hash");
  });
});
