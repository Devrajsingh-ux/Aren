import type { ArenConfig } from "./types.js";
type WarnState = {
    warned: boolean;
};
export type SessionDefaultsOptions = {
    warn?: (message: string) => void;
    warnState?: WarnState;
};
export declare function applyMessageDefaults(cfg: ArenConfig): ArenConfig;
export declare function applySessionDefaults(cfg: ArenConfig, options?: SessionDefaultsOptions): ArenConfig;
export declare function applyTalkApiKey(config: ArenConfig): ArenConfig;
export declare function applyTalkConfigNormalization(config: ArenConfig): ArenConfig;
export declare function applyModelDefaults(cfg: ArenConfig): ArenConfig;
export declare function applyAgentDefaults(cfg: ArenConfig): ArenConfig;
export declare function applyLoggingDefaults(cfg: ArenConfig): ArenConfig;
export declare function applyContextPruningDefaults(cfg: ArenConfig): ArenConfig;
export declare function applyCompactionDefaults(cfg: ArenConfig): ArenConfig;
export declare function resetSessionDefaultsWarningForTests(): void;
export {};
