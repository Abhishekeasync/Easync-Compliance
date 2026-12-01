import { describe, expect, it } from "vitest";
import { turnstileVerifier } from "./captcha";
import { emailFlags } from "./emailFlags";
import { hashIp } from "./ipHash";

describe("email flags", () => {
  it("flags free and disposable domains without rejecting either", () => {
    expect(emailFlags("a@gmail.com")).toEqual({ freeEmail: true, disposable: false });
    expect(emailFlags("a@mailinator.com")).toEqual({ freeEmail: false, disposable: true });
    expect(emailFlags("a@company.com")).toEqual({ freeEmail: false, disposable: false });
  });
});

describe("hashIp", () => {
  it("returns a stable hash and never the raw address", () => {
    const first = hashIp("203.0.113.10", "local-test-pepper-1");
    expect(first).toHaveLength(64);
    expect(first).not.toContain("203.0.113.10");
    expect(hashIp("203.0.113.10", "local-test-pepper-1")).toBe(first);
    expect(hashIp("203.0.113.10", "local-test-pepper-2")).not.toBe(first);
  });
});

describe("turnstileVerifier", () => {
  it("passes, fails, and fails open", async () => {
    const pass = turnstileVerifier("secret", async () => Response.json({ success: true }));
    const fail = turnstileVerifier("secret", async () => Response.json({ success: false }));
    const down = turnstileVerifier("secret", async () => new Response("nope", { status: 500 }));
    const broken = turnstileVerifier("secret", async () => {
      throw new Error("network");
    });
    expect(await pass.verify("token", "203.0.113.10")).toBe("pass");
    expect(await fail.verify("token", "203.0.113.10")).toBe("fail");
    expect(await down.verify("token", "203.0.113.10")).toBe("unavailable");
    expect(await broken.verify("token", "203.0.113.10")).toBe("unavailable");
  });
});
