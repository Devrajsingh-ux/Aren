import type { AgentToolResult } from "@mariozechner/pi-agent-core";
import type { ArenConfig } from "../../config/config.js";
export declare function handleDiscordAction(params: Record<string, unknown>, cfg: ArenConfig, options?: {
    mediaLocalRoots?: readonly string[];
}): Promise<AgentToolResult<unknown>>;
