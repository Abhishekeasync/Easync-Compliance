export type CaptchaResult = "pass" | "fail" | "unavailable";

export interface CaptchaVerifier {
  verify(token: string, ip: string | undefined): Promise<CaptchaResult>;
}

export function fakeCaptcha(result: CaptchaResult): CaptchaVerifier {
  return { verify: async () => result };
}

export function turnstileVerifier(secret: string, fetchImpl: typeof fetch = fetch): CaptchaVerifier {
  return {
    async verify(token, ip) {
      const body = new URLSearchParams({ secret, response: token });
      if (ip) body.set("remoteip", ip);
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 5000);
      try {
        const response = await fetchImpl("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
          method: "POST",
          body,
          signal: controller.signal,
        });
        if (!response.ok) return "unavailable";
        const payload = (await response.json()) as { success?: boolean };
        return payload.success === true ? "pass" : "fail";
      } catch {
        return "unavailable";
      } finally {
        clearTimeout(timer);
      }
    },
  };
}
