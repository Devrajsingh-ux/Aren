import type { ArenConfig } from "../config/config.js";
export declare function applyVercelAiGatewayProviderConfig(cfg: ArenConfig): ArenConfig;
export declare function applyCloudflareAiGatewayProviderConfig(cfg: ArenConfig, params?: {
    accountId?: string;
    gatewayId?: string;
}): ArenConfig;
export declare function applyVercelAiGatewayConfig(cfg: ArenConfig): ArenConfig;
export declare function applyCloudflareAiGatewayConfig(cfg: ArenConfig, params?: {
    accountId?: string;
    gatewayId?: string;
}): ArenConfig;
