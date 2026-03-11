import type { ChannelMessageActionName, ChannelToolSend } from "../channels/plugins/types.js";
import type { ArenConfig } from "../config/config.js";
export declare function listSlackMessageActions(cfg: ArenConfig): ChannelMessageActionName[];
export declare function extractSlackToolSend(args: Record<string, unknown>): ChannelToolSend | null;
