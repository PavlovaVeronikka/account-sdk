// src/utils/validateConfig.ts
export interface AccountSdkConfig {
  network: string;
  rpcUrl?: string;
}

export function validateAccountSdkConfig(config: AccountSdkConfig): void {
  if (!config) throw new Error("Account SDK config is required");

  if (!config.network || typeof config.network !== "string" || !config.network.trim()) {
    throw new Error("Invalid Account SDK config: 'network' must be a non-empty string");
  }

  if (config.rpcUrl !== undefined) {
    if (typeof config.rpcUrl !== "string" || !config.rpcUrl.trim()) {
      throw new Error("Invalid Account SDK config: 'rpcUrl' must be a non-empty string when provided");
    }
  }
}
