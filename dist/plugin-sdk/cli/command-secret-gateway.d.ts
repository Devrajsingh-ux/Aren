import type { ArenConfig } from "../config/config.js";
type ResolveCommandSecretsResult = {
    resolvedConfig: ArenConfig;
    diagnostics: string[];
    targetStatesByPath: Record<string, CommandSecretTargetState>;
    hadUnresolvedTargets: boolean;
};
export type CommandSecretResolutionMode = "strict" | "summary" | "operational_readonly";
export type CommandSecretTargetState = "resolved_gateway" | "resolved_local" | "inactive_surface" | "unresolved";
export declare function resolveCommandSecretRefsViaGateway(params: {
    config: ArenConfig;
    commandName: string;
    targetIds: Set<string>;
    mode?: CommandSecretResolutionMode;
}): Promise<ResolveCommandSecretsResult>;
export {};
