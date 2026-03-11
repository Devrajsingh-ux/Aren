import type { ArenConfig } from "../../config/config.js";
import type { AnyAgentTool } from "./common.js";
export declare function createMemorySearchTool(options: {
    config?: ArenConfig;
    agentSessionKey?: string;
}): AnyAgentTool | null;
export declare function createMemoryGetTool(options: {
    config?: ArenConfig;
    agentSessionKey?: string;
}): AnyAgentTool | null;
