import type { AgentToolResult } from "@mariozechner/pi-agent-core";
import type { ArenConfig } from "../../config/config.js";
export type SlackActionContext = {
    /** Current channel ID for auto-threading. */
    currentChannelId?: string;
    /** Current thread timestamp for auto-threading. */
    currentThreadTs?: string;
    /** Reply-to mode for auto-threading. */
    replyToMode?: "off" | "first" | "all";
    /** Mutable ref to track if a reply was sent (for "first" mode). */
    hasRepliedRef?: {
        value: boolean;
    };
    /** Allowed local media directories for file uploads. */
    mediaLocalRoots?: readonly string[];
};
export declare function handleSlackAction(params: Record<string, unknown>, cfg: ArenConfig, context?: SlackActionContext): Promise<AgentToolResult<unknown>>;
