import type { ArenConfig } from "./types.js";
export declare function collectConfigRuntimeEnvVars(cfg?: ArenConfig): Record<string, string>;
export declare function collectConfigServiceEnvVars(cfg?: ArenConfig): Record<string, string>;
/** @deprecated Use `collectConfigRuntimeEnvVars` or `collectConfigServiceEnvVars`. */
export declare function collectConfigEnvVars(cfg?: ArenConfig): Record<string, string>;
export declare function createConfigRuntimeEnv(cfg: ArenConfig, baseEnv?: NodeJS.ProcessEnv): NodeJS.ProcessEnv;
export declare function applyConfigEnvVars(cfg: ArenConfig, env?: NodeJS.ProcessEnv): void;
