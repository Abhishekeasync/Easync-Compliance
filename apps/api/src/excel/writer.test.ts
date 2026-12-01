import { describe, expect, it } from "vitest";
import { PermanentError, RetryableError } from "../jobs/errors";
import { SHEET_HEADERS, toSheetValues, type SheetLead, type SheetValues } from "./row";
import { graphSheetWriter } from "./writer";

const lead: SheetLead = {
  id: "lead-1",
  createdAt: new Date("2026-11-30T09:30:00.000Z"),
  name: "Jane Carter",
  email: "jane@company.com",
  designation: "CEO",
  company: "Acme",
  country: "US",
  phoneE164: null,
  need: "Set up an LLP",
  industry: null,
  industryOther: null,
};

function values(): SheetValues {
  return { ...toSheetValues(lead), Company: "=1+1" };
}

type Call = { url: string; method: string; body: string; authorization: string; session: string };

function columns(headers: readonly string[] = SHEET_HEADERS) {
  return {
    value: headers.map((name, index) => ({ id: `col-${index}`, name, index })),
  };
}

function harness(route: (call: Call, calls: Call[]) => Response) {
  const calls: Call[] = [];
  const fetchImpl: typeof fetch = async (url, init) => {
    const headers = new Headers(init?.headers);
    const call = {
      url: String(url),
      method: init?.method ?? "GET",
      body: String(init?.body ?? ""),
      authorization: headers.get("authorization") ?? "",
      session: headers.get("workbook-session-id") ?? "",
    };
    calls.push(call);
    return route(call, calls);
  };
  return { calls, fetchImpl };
}

function json(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), { status });
}

function writer(fetchImpl: typeof fetch, now?: () => number) {
  return graphSheetWriter({
    tenantId: "tenant-1",
    clientId: "client-1",
    clientSecret: "secret-1",
    driveId: "drive-1",
    itemId: "item-1",
    tableName: "Leads",
    fetchImpl,
    now,
  });
}

function route(range: unknown, addStatus = 200, addBody = "{}") {
  return (call: Call) => {
    if (call.url.includes("/oauth2/v2.0/token")) return json({ access_token: "tok", expires_in: 3600 });
    if (call.url.endsWith("/createSession")) return json({ id: "session-1" });
    if (call.url.endsWith("/closeSession")) return json({});
    if (call.url.endsWith("/range")) return json(range);
    if (call.url.endsWith("/columns")) return json(columns());
    if (call.url.endsWith("/rows/add")) return new Response(addBody, { status: addStatus, headers: { "retry-after": "15" } });
    return json({}, 404);
  };
}

describe("graphSheetWriter", () => {
  it("appends on the first attempt and skips a lead that is already in the sheet", async () => {
    const first = harness(route({ values: [["Lead ID"]] }));
    await writer(first.fetchImpl).append("lead-1", values(), 1);
    const added = first.calls.find((call) => call.url.endsWith("/rows/add"));
    expect(added?.url).toBe("https://graph.microsoft.com/v1.0/drives/drive-1/items/item-1/workbook/tables/Leads/rows/add");
    expect(added?.authorization).toBe("Bearer tok");
    expect(added?.session).toBe("session-1");
    const cells = JSON.parse(added?.body ?? "{}").values[0] as string[];
    expect(cells[0]).toBe("lead-1");
    expect(cells[SHEET_HEADERS.indexOf("Company")]).toBe("'=1+1");
    expect(first.calls.some((call) => call.url.endsWith("/range"))).toBe(false);
    expect(first.calls.at(-1)?.url.endsWith("/closeSession")).toBe(true);
    expect(first.calls[0]?.body).toContain("grant_type=client_credentials");

    const second = harness(route({ values: [["Lead ID"], ["lead-1"]] }));
    await writer(second.fetchImpl).append("lead-1", values(), 2);
    expect(second.calls.some((call) => call.url.endsWith("/rows/add"))).toBe(false);
    expect(second.calls.at(-1)?.url.endsWith("/closeSession")).toBe(true);
  });

  it("appends on a retry when the lead id is not already there", async () => {
    const { calls, fetchImpl } = harness(route({ values: [["Lead ID"], ["other-lead"]] }));
    await writer(fetchImpl).append("lead-1", values(), 2);
    expect(calls.filter((call) => call.url.endsWith("/rows/add"))).toHaveLength(1);
  });

  it("reuses a token and refreshes it after it expires", async () => {
    let clock = 1_000_000;
    const { calls, fetchImpl } = harness(route({ values: [] }));
    const client = writer(fetchImpl, () => clock);
    await client.append("lead-1", values(), 1);
    await client.append("lead-2", values(), 1);
    expect(calls.filter((call) => call.url.includes("/token"))).toHaveLength(1);
    clock += 3_600_000;
    await client.append("lead-3", values(), 1);
    expect(calls.filter((call) => call.url.includes("/token"))).toHaveLength(2);
  });

  it("maps a rate limit and a rejection without keeping the response body", async () => {
    const limited = harness(route({ values: [] }, 429, "jane@company.com"));
    await expect(writer(limited.fetchImpl).append("lead-1", values(), 1)).rejects.toMatchObject({
      name: "RetryableError",
      message: "excel unavailable",
      retryAfterMs: 15_000,
    });
    expect(limited.calls.at(-1)?.url.endsWith("/closeSession")).toBe(true);

    const rejected = harness(route({ values: [] }, 404, "jane@company.com"));
    await expect(writer(rejected.fetchImpl).append("lead-1", values(), 1)).rejects.toBeInstanceOf(PermanentError);
    await expect(writer(rejected.fetchImpl).append("lead-1", values(), 1)).rejects.toMatchObject({ message: "excel rejected" });

    const down = harness(route({ values: [] }, 503, "jane@company.com"));
    await expect(writer(down.fetchImpl).append("lead-1", values(), 1)).rejects.toBeInstanceOf(RetryableError);
  });

  it("refuses a table whose first column is not the lead id", async () => {
    const headers = ["Name", ...SHEET_HEADERS.filter((header) => header !== "Name")];
    const { calls, fetchImpl } = harness((call) => {
      if (call.url.includes("/token")) return json({ access_token: "tok", expires_in: 3600 });
      if (call.url.endsWith("/createSession")) return json({ id: "session-1" });
      if (call.url.endsWith("/closeSession")) return json({});
      if (call.url.endsWith("/columns")) return json(columns(headers));
      return json({});
    });
    await expect(writer(fetchImpl).append("lead-1", values(), 1)).rejects.toMatchObject({ message: "excel rejected" });
    expect(calls.some((call) => call.url.endsWith("/rows/add"))).toBe(false);
  });
});
