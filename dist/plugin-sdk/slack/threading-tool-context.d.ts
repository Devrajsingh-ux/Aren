import type { ChannelThreadingContext, ChannelThreadingToolContext } from "../channels/plugins/types.js";
import type { ArenConfig } from "../config/config.js";
export declare function buildSlackThreadingToolContext(params: {
    cfg: ArenConfig;
    accountId?: string | null;
    context: ChannelThreadingContext;
    hasRepliedRef?: {
        value: boolean;
    };
}): ChannelThreadingToolContext;
