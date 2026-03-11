import type { ArenConfig } from "../../config/config.js";
import type { ChannelId } from "./types.js";
export declare function resolveChannelConfigWrites(params: {
    cfg: ArenConfig;
    channelId?: ChannelId | null;
    accountId?: string | null;
}): boolean;
