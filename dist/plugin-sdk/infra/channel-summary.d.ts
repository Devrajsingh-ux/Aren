import { type ArenConfig } from "../config/config.js";
export type ChannelSummaryOptions = {
    colorize?: boolean;
    includeAllowFrom?: boolean;
    sourceConfig?: ArenConfig;
};
export declare function buildChannelSummary(cfg?: ArenConfig, options?: ChannelSummaryOptions): Promise<string[]>;
