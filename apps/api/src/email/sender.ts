import { PermanentError, RetryableError } from "../jobs/errors";

export type OutboundEmail = {
  to: string[];
  subject: string;
  text: string;
  html: string;
};

export interface EmailSender {
  send(message: OutboundEmail): Promise<void>;
}

export async function resendDomainReady(apiKey: string, from: string, fetchImpl: typeof fetch = fetch) {
  const domain = fromDomain(from);
  if (!domain) return false;
  try {
    const response = await fetchImpl("https://api.resend.com/domains", {
      headers: { authorization: `Bearer ${apiKey}` },
    });
    if (!response.ok) return false;
    const body = (await response.json()) as { data?: Array<{ name?: string; status?: string }> };
    return body.data?.some((item) => item.name?.toLowerCase() === domain && item.status === "verified") ?? false;
  } catch {
    return false;
  }
}

function fromDomain(from: string) {
  return from.match(/@([a-z0-9.-]+\.[a-z]{2,})/i)?.[1]?.toLowerCase() ?? "";
}

export function resendSender(options: { apiKey: string; from: string; fetchImpl?: typeof fetch }): EmailSender {
  const fetchImpl = options.fetchImpl ?? fetch;
  return {
    async send(message) {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 10_000);
      try {
        const response = await fetchImpl("https://api.resend.com/emails", {
          method: "POST",
          headers: {
            authorization: `Bearer ${options.apiKey}`,
            "content-type": "application/json",
          },
          body: JSON.stringify({
            from: options.from,
            to: message.to,
            subject: message.subject,
            text: message.text,
            html: message.html,
          }),
          signal: controller.signal,
        });
        if (response.ok) return;
        if (response.status === 429 || response.status >= 500) {
          throw new RetryableError("email unavailable", retryAfterMs(response.headers.get("retry-after")));
        }
        throw new PermanentError("email rejected");
      } catch (error) {
        if (error instanceof RetryableError || error instanceof PermanentError) throw error;
        throw new RetryableError("email unavailable");
      } finally {
        clearTimeout(timer);
      }
    },
  };
}

function retryAfterMs(header: string | null) {
  if (!header) return undefined;
  const seconds = Number(header);
  if (Number.isFinite(seconds) && seconds >= 0) return Math.round(seconds * 1000);
  const date = Date.parse(header);
  if (Number.isNaN(date)) return undefined;
  return Math.max(0, date - Date.now());
}
