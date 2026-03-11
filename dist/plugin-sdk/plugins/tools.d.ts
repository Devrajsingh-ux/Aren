import type { AnyAgentTool } from "../agents/tools/common.js";
import type { ArenPluginToolContext } from "./types.js";
type PluginToolMeta = {
    pluginId: string;
    optional: boolean;
};
export declare function getPluginToolMeta(tool: AnyAgentTool): PluginToolMeta | undefined;
export declare function resolvePluginTools(params: {
    context: ArenPluginToolContext;
    existingToolNames?: Set<string>;
    toolAllowlist?: string[];
    suppressNameConflicts?: boolean;
}): AnyAgentTool[];
export {};
