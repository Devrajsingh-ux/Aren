import type { ArenConfig } from "../config/config.js";
export declare function resolveDiagnosticFlags(cfg?: ArenConfig, env?: NodeJS.ProcessEnv): string[];
export declare function matchesDiagnosticFlag(flag: string, enabledFlags: string[]): boolean;
export declare function isDiagnosticFlagEnabled(flag: string, cfg?: ArenConfig, env?: NodeJS.ProcessEnv): boolean;
