// src/errors/AccountSdkError.ts
export class AccountSdkError extends Error {
  public readonly code: string;
  public override readonly cause?: unknown;

  constructor(message: string, code: string, cause?: unknown) {
    super(message);
    this.name = "AccountSdkError";
    this.code = code;
    this.cause = cause;
  }
}
