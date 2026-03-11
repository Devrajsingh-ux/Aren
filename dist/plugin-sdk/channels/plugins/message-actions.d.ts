import type { AgentToolResult } from "@mariozechner/pi-agent-core";
import type { ArenConfig } from "../../config/config.js";
import type { ChannelMessageActionContext, ChannelMessageActionName } from "./types.js";
export declare function listChannelMessageActions(cfg: ArenConfig): ChannelMessageActionName[];
export declare function supportsChannelMessageButtons(cfg: ArenConfig): boolean;
export declare function supportsChannelMessageButtonsForChannel(params: {
    cfg: ArenConfig;
    channel?: string;
}): boolean;
export declare function supportsChannelMessageCards(cfg: ArenConfig): boolean;
export declare function supportsChannelMessageCardsForChannel(params: {
    cfg: ArenConfig;
    channel?: string;
}): boolean;
export declare function dispatchChannelMessageAction(ctx: ChannelMessageActionContext): Promise<AgentToolResult<unknown> | null>;
