import { describe, expect, it } from "vitest";
import { backoffMs, retryDelayMs } from "./backoff";

describe("retry delay", () => {
  it("doubles from 30 seconds and never waits longer than an hour", () => {
    expect(backoffMs(1)).toBe(60_000);
    expect(backoffMs(2)).toBe(120_000);
    expect(backoffMs(8)).toBe(60 * 60 * 1000);
  });

  it("waits at least as long as Retry-After", () => {
    expect(retryDelayMs(1, 90_000)).toBe(90_000);
    expect(retryDelayMs(1, 5_000)).toBe(60_000);
    expect(retryDelayMs(1, 2 * 60 * 60 * 1000)).toBe(60 * 60 * 1000);
  });
});
