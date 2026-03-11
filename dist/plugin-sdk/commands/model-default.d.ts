import type { ArenConfig } from "../config/config.js";
import type { AgentModelListConfig } from "../config/types.js";
export declare function resolvePrimaryModel(model?: AgentModelListConfig | string): string | undefined;
export declare function applyAgentDefaultPrimaryModel(params: {
    cfg: ArenConfig;
    model: string;
    legacyModels?: Set<string>;
}): {
    next: ArenConfig;
    changed: boolean;
};
