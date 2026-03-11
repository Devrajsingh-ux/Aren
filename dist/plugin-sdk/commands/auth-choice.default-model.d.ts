import type { ArenConfig } from "../config/config.js";
import type { WizardPrompter } from "../wizard/prompts.js";
export declare function applyDefaultModelChoice(params: {
    config: ArenConfig;
    setDefaultModel: boolean;
    defaultModel: string;
    applyDefaultConfig: (config: ArenConfig) => ArenConfig;
    applyProviderConfig: (config: ArenConfig) => ArenConfig;
    noteDefault?: string;
    noteAgentModel: (model: string) => Promise<void>;
    prompter: WizardPrompter;
}): Promise<{
    config: ArenConfig;
    agentModelOverride?: string;
}>;
