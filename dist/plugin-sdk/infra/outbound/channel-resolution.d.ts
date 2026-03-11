import type { ChannelPlugin } from "../../channels/plugins/types.js";
import type { ArenConfig } from "../../config/config.js";
import { type DeliverableMessageChannel } from "../../utils/message-channel.js";
export declare function normalizeDeliverableOutboundChannel(raw?: string | null): DeliverableMessageChannel | undefined;
export declare function resolveOutboundChannelPlugin(params: {
    channel: string;
    cfg?: ArenConfig;
}): ChannelPlugin | undefined;
