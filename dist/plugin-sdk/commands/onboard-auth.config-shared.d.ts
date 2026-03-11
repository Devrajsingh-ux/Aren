import type { ArenConfig } from "../config/config.js";
import type { AgentModelEntryConfig } from "../config/types.agent-defaults.js";
import type { ModelApi, ModelDefinitionConfig, ModelProviderConfig } from "../config/types.models.js";
export declare function applyOnboardAuthAgentModelsAndProviders(cfg: ArenConfig, params: {
    agentModels: Record<string, AgentModelEntryConfig>;
    providers: Record<string, ModelProviderConfig>;
}): ArenConfig;
export declare function applyAgentDefaultModelPrimary(cfg: ArenConfig, primary: string): ArenConfig;
export declare function applyProviderConfigWithDefaultModels(cfg: ArenConfig, params: {
    agentModels: Record<string, AgentModelEntryConfig>;
    providerId: string;
    api: ModelApi;
    baseUrl: string;
    defaultModels: ModelDefinitionConfig[];
    defaultModelId?: string;
}): ArenConfig;
export declare function applyProviderConfigWithDefaultModel(cfg: ArenConfig, params: {
    agentModels: Record<string, AgentModelEntryConfig>;
    providerId: string;
    api: ModelApi;
    baseUrl: string;
    defaultModel: ModelDefinitionConfig;
    defaultModelId?: string;
}): ArenConfig;
export declare function applyProviderConfigWithModelCatalog(cfg: ArenConfig, params: {
    agentModels: Record<string, AgentModelEntryConfig>;
    providerId: string;
    api: ModelApi;
    baseUrl: string;
    catalogModels: ModelDefinitionConfig[];
}): ArenConfig;
