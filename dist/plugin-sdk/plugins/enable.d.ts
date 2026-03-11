import type { ArenConfig } from "../config/config.js";
export type PluginEnableResult = {
    config: ArenConfig;
    enabled: boolean;
    reason?: string;
};
export declare function enablePluginInConfig(cfg: ArenConfig, pluginId: string): PluginEnableResult;
