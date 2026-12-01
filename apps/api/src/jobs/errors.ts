export class RetryableError extends Error {
  readonly retryAfterMs?: number;

  constructor(code: string, retryAfterMs?: number) {
    super(code);
    this.name = "RetryableError";
    this.retryAfterMs = retryAfterMs;
  }
}

export class PermanentError extends Error {
  constructor(code: string) {
    super(code);
    this.name = "PermanentError";
  }
}

export function errorCode(error: unknown) {
  if (error instanceof RetryableError || error instanceof PermanentError) {
    return error.message.slice(0, 200);
  }
  return "job failed";
}
