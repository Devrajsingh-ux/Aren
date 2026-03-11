import type { ArenConfig } from "../config/config.js";
export declare function applyMinimaxProviderConfig(cfg: ArenConfig): ArenConfig;
export declare function applyMinimaxHostedProviderConfig(cfg: ArenConfig, params?: {
    baseUrl?: string;
}): ArenConfig;
export declare function applyMinimaxConfig(cfg: ArenConfig): ArenConfig;
export declare function applyMinimaxHostedConfig(cfg: ArenConfig, params?: {
    baseUrl?: string;
}): ArenConfig;
export declare function applyMinimaxApiProviderConfig(cfg: ArenConfig, modelId?: string): ArenConfig;
export declare function applyMinimaxApiConfig(cfg: ArenConfig, modelId?: string): ArenConfig;
export declare function applyMinimaxApiProviderConfigCn(cfg: ArenConfig, modelId?: string): ArenConfig;
export declare function applyMinimaxApiConfigCn(cfg: ArenConfig, modelId?: string): ArenConfig;
