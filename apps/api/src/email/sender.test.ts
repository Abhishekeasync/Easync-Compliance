import { describe, expect, it } from "vitest";
import { PermanentError, RetryableError } from "../jobs/errors";
import { resendDomainReady, resendSender } from "./sender";

const message = { to: ["jane@company.com"], subject: "Hello", text: "Hello", html: "<p>Hello</p>" };

function sender(response: () => Response | Promise<Response>) {
  const calls: Array<{ url: string; body: string; authorization: string }> = [];
  const client = resendSender({
    apiKey: "re_test",
    from: "Easync Compliances <consult@easync.example>",
    fetchImpl: async (url, init) => {
      const headers = new Headers(init?.headers);
      calls.push({ url: String(url), body: String(init?.body), authorization: headers.get("authorization") ?? "" });
      return response();
    },
  });
  return { client, calls };
}

describe("resendDomainReady", () => {
  it("accepts only the verified from-domain", async () => {
    const fetchImpl: typeof fetch = async () =>
      new Response(JSON.stringify({ data: [{ name: "easync-compliances.com", status: "verified" }] }), { status: 200 });
    await expect(resendDomainReady("re_test", "Easync Compliance <noreply@easync-compliances.com>", fetchImpl)).resolves.toBe(true);
    const missing: typeof fetch = async () => new Response(JSON.stringify({ data: [{ name: "other.example", status: "verified" }] }), { status: 200 });
    await expect(resendDomainReady("re_test", "noreply@easync-compliances.com", missing)).resolves.toBe(false);
  });
});

describe("resendSender", () => {
  it("posts the message without keeping the response", async () => {
    const { client, calls } = sender(() => new Response("{}", { status: 200 }));
    await client.send(message);
    expect(calls[0]?.url).toBe("https://api.resend.com/emails");
    expect(calls[0]?.authorization).toBe("Bearer re_test");
    expect(JSON.parse(calls[0]?.body ?? "{}")).toMatchObject({
      from: "Easync Compliances <consult@easync.example>",
      to: ["jane@company.com"],
      subject: "Hello",
    });
  });

  it("retries after a 429 and treats a rejection as permanent", async () => {
    const limited = sender(() => new Response("slow down", { status: 429, headers: { "retry-after": "15" } }));
    await expect(limited.client.send(message)).rejects.toMatchObject({ name: "RetryableError", retryAfterMs: 15_000 });
    await expect(limited.client.send(message)).rejects.toBeInstanceOf(RetryableError);

    const rejected = sender(() => new Response("bad from", { status: 422 }));
    await expect(rejected.client.send(message)).rejects.toBeInstanceOf(PermanentError);

    const down = sender(() => new Response("down", { status: 503 }));
    await expect(down.client.send(message)).rejects.toMatchObject({ name: "RetryableError", message: "email unavailable" });

    const offline = sender(() => {
      throw new Error("jane@company.com");
    });
    await expect(offline.client.send(message)).rejects.toMatchObject({ message: "email unavailable" });
  });
});
