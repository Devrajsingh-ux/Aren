import type { ArenConfig } from "../config/config.js";
import { resolveAgentIdFromSessionKey } from "../routing/session-key.js";
export { resolveAgentIdFromSessionKey };
type AgentEntry = NonNullable<NonNullable<ArenConfig["agents"]>["list"]>[number];
type ResolvedAgentConfig = {
    name?: string;
    workspace?: string;
    agentDir?: string;
    model?: AgentEntry["model"];
    skills?: AgentEntry["skills"];
    memorySearch?: AgentEntry["memorySearch"];
    humanDelay?: AgentEntry["humanDelay"];
    heartbeat?: AgentEntry["heartbeat"];
    identity?: AgentEntry["identity"];
    groupChat?: AgentEntry["groupChat"];
    subagents?: AgentEntry["subagents"];
    sandbox?: AgentEntry["sandbox"];
    tools?: AgentEntry["tools"];
};
export declare function listAgentEntries(cfg: ArenConfig): AgentEntry[];
export declare function listAgentIds(cfg: ArenConfig): string[];
export declare function resolveDefaultAgentId(cfg: ArenConfig): string;
export declare function resolveSessionAgentIds(params: {
    sessionKey?: string;
    config?: ArenConfig;
    agentId?: string;
}): {
    defaultAgentId: string;
    sessionAgentId: string;
};
export declare function resolveSessionAgentId(params: {
    sessionKey?: string;
    config?: ArenConfig;
}): string;
export declare function resolveAgentConfig(cfg: ArenConfig, agentId: string): ResolvedAgentConfig | undefined;
export declare function resolveAgentSkillsFilter(cfg: ArenConfig, agentId: string): string[] | undefined;
export declare function resolveAgentExplicitModelPrimary(cfg: ArenConfig, agentId: string): string | undefined;
export declare function resolveAgentEffectiveModelPrimary(cfg: ArenConfig, agentId: string): string | undefined;
export declare function resolveAgentModelPrimary(cfg: ArenConfig, agentId: string): string | undefined;
export declare function resolveAgentModelFallbacksOverride(cfg: ArenConfig, agentId: string): string[] | undefined;
export declare function resolveFallbackAgentId(params: {
    agentId?: string | null;
    sessionKey?: string | null;
}): string;
export declare function resolveRunModelFallbacksOverride(params: {
    cfg: ArenConfig | undefined;
    agentId?: string | null;
    sessionKey?: string | null;
}): string[] | undefined;
export declare function hasConfiguredModelFallbacks(params: {
    cfg: ArenConfig | undefined;
    agentId?: string | null;
    sessionKey?: string | null;
}): boolean;
export declare function resolveEffectiveModelFallbacks(params: {
    cfg: ArenConfig;
    agentId: string;
    hasSessionModelOverride: boolean;
}): string[] | undefined;
export declare function resolveAgentWorkspaceDir(cfg: ArenConfig, agentId: string): string;
export declare function resolveAgentIdsByWorkspacePath(cfg: ArenConfig, workspacePath: string): string[];
export declare function resolveAgentIdByWorkspacePath(cfg: ArenConfig, workspacePath: string): string | undefined;
export declare function resolveAgentDir(cfg: ArenConfig, agentId: string): string;
