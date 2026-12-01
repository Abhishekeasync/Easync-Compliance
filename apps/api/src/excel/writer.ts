import { PermanentError, RetryableError } from "../jobs/errors";
import { SHEET_HEADERS, type SheetHeader, type SheetValues } from "./row";
import { sanitizeCell } from "./sanitize";

export interface SheetWriter {
  append(leadId: string, values: SheetValues, attempt: number): Promise<void>;
}

type Column = { id: string; name: string; index: number };

export function graphSheetWriter(options: {
  tenantId: string;
  clientId: string;
  clientSecret: string;
  driveId: string;
  itemId: string;
  tableName: string;
  fetchImpl?: typeof fetch;
  now?: () => number;
}): SheetWriter {
  const fetchImpl = options.fetchImpl ?? fetch;
  const now = options.now ?? Date.now;
  const workbook = `https://graph.microsoft.com/v1.0/drives/${encodeURIComponent(options.driveId)}/items/${encodeURIComponent(options.itemId)}/workbook`;
  const table = `${workbook}/tables/${encodeURIComponent(options.tableName)}`;
  let token: { value: string; expiresAt: number } | null = null;
  let columns: Column[] | null = null;

  async function request(url: string, init: RequestInit) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 20_000);
    try {
      return await fetchImpl(url, { ...init, signal: controller.signal });
    } catch (error) {
      if (error instanceof RetryableError || error instanceof PermanentError) throw error;
      throw new RetryableError("excel unavailable");
    } finally {
      clearTimeout(timer);
    }
  }

  async function accessToken() {
    if (token && token.expiresAt > now()) return token.value;
    const response = await request(`https://login.microsoftonline.com/${encodeURIComponent(options.tenantId)}/oauth2/v2.0/token`, {
      method: "POST",
      headers: { "content-type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({
        client_id: options.clientId,
        client_secret: options.clientSecret,
        scope: "https://graph.microsoft.com/.default",
        grant_type: "client_credentials",
      }),
    });
    token = readToken(await readJson(response), now());
    return token.value;
  }

  async function send(url: string, init: RequestInit, session?: string, refreshed = false): Promise<Response> {
    const headers = new Headers(init.headers);
    headers.set("authorization", `Bearer ${await accessToken()}`);
    if (session) headers.set("workbook-session-id", session);
    const response = await request(url, { ...init, headers });
    if (response.status !== 401 || refreshed) return response;
    token = null;
    await response.body?.cancel().catch(() => undefined);
    return send(url, init, session, true);
  }

  async function openSession() {
    const response = await send(`${workbook}/createSession`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ persistChanges: true }),
    });
    return readSession(await readJson(response));
  }

  async function loadColumns(session: string) {
    if (columns) return columns;
    const response = await send(`${table}/columns`, { method: "GET" }, session);
    columns = readColumns(await readJson(response));
    return columns;
  }

  async function containsLead(session: string, live: Column[], leadId: string) {
    const column = live.find((entry) => entry.name === "Lead ID");
    if (!column) throw new PermanentError("excel rejected");
    const response = await send(`${table}/columns/${encodeURIComponent(column.id)}/range`, { method: "GET" }, session);
    return contains(await readJson(response), leadId);
  }

  async function addRow(session: string, live: Column[], leadId: string, values: SheetValues) {
    const response = await send(
      `${table}/rows/add`,
      {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ values: [live.map((column) => cell(column.name, leadId, values))] }),
      },
      session,
    );
    if (!response.ok) await fail(response);
    await response.body?.cancel().catch(() => undefined);
  }

  return {
    async append(leadId, values, attempt) {
      const session = await openSession();
      let failed: unknown;
      try {
        const live = await loadColumns(session);
        const present = attempt > 1 && (await containsLead(session, live, leadId));
        if (!present) await addRow(session, live, leadId, values);
      } catch (error) {
        failed = error;
      } finally {
        try {
          const response = await send(`${workbook}/closeSession`, { method: "POST" }, session);
          if (!response.ok) await fail(response);
          await response.body?.cancel().catch(() => undefined);
        } catch (error) {
          if (!failed) failed = error;
        }
      }
      if (failed) throw failed;
    },
  };
}

function cell(name: string, leadId: string, values: SheetValues) {
  if (name === "Lead ID") return sanitizeCell(leadId);
  if (isHeader(name)) return sanitizeCell(values[name]);
  return "";
}

function isHeader(name: string): name is SheetHeader {
  return (SHEET_HEADERS as readonly string[]).includes(name);
}

async function readJson(response: Response) {
  if (!response.ok) await fail(response);
  try {
    return await response.json();
  } catch {
    throw new RetryableError("excel unavailable");
  }
}

async function fail(response: Response): Promise<never> {
  await response.body?.cancel().catch(() => undefined);
  if (response.status === 429 || response.status >= 500) {
    throw new RetryableError("excel unavailable", retryAfterMs(response.headers.get("retry-after")));
  }
  throw new PermanentError("excel rejected");
}

function readToken(payload: unknown, now: number) {
  if (!payload || typeof payload !== "object" || !("access_token" in payload)) throw new RetryableError("excel unavailable");
  const accessToken = payload.access_token;
  if (typeof accessToken !== "string" || accessToken === "") throw new RetryableError("excel unavailable");
  const expiresIn = "expires_in" in payload && typeof payload.expires_in === "number" ? payload.expires_in : 300;
  return { value: accessToken, expiresAt: now + expiresIn * 1000 - 60_000 };
}

function readSession(payload: unknown) {
  if (!payload || typeof payload !== "object" || !("id" in payload) || typeof payload.id !== "string" || payload.id === "") {
    throw new RetryableError("excel unavailable");
  }
  return payload.id;
}

function readColumns(payload: unknown) {
  if (!payload || typeof payload !== "object" || !("value" in payload) || !Array.isArray(payload.value)) {
    throw new RetryableError("excel unavailable");
  }
  const columns: Column[] = [];
  for (const [position, entry] of payload.value.entries()) {
    if (!entry || typeof entry !== "object" || !("id" in entry) || !("name" in entry)) throw new RetryableError("excel unavailable");
    const { id, name } = entry;
    if (typeof id !== "string" || typeof name !== "string") throw new RetryableError("excel unavailable");
    const index = "index" in entry && typeof entry.index === "number" ? entry.index : position;
    columns.push({ id, name, index });
  }
  columns.sort((left, right) => left.index - right.index);
  if (columns[0]?.name !== "Lead ID") throw new PermanentError("excel rejected");
  for (const header of SHEET_HEADERS) {
    if (!columns.some((column) => column.name === header)) throw new PermanentError("excel rejected");
  }
  return columns;
}

function contains(payload: unknown, leadId: string) {
  if (!payload || typeof payload !== "object" || !("values" in payload) || !Array.isArray(payload.values)) {
    throw new RetryableError("excel unavailable");
  }
  return payload.values.some((row) => Array.isArray(row) && row.some((item) => item === leadId));
}

function retryAfterMs(header: string | null) {
  if (!header) return undefined;
  const seconds = Number(header);
  if (Number.isFinite(seconds) && seconds >= 0) return Math.round(seconds * 1000);
  const date = Date.parse(header);
  if (Number.isNaN(date)) return undefined;
  return Math.max(0, date - Date.now());
}
