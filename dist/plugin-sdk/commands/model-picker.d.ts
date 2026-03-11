import type { ArenConfig } from "../config/config.js";
import type { WizardPrompter } from "../wizard/prompts.js";
type PromptDefaultModelParams = {
    config: ArenConfig;
    prompter: WizardPrompter;
    allowKeep?: boolean;
    includeManual?: boolean;
    includeVllm?: boolean;
    ignoreAllowlist?: boolean;
    preferredProvider?: string;
    agentDir?: string;
    message?: string;
};
type PromptDefaultModelResult = {
    model?: string;
    config?: ArenConfig;
};
type PromptModelAllowlistResult = {
    models?: string[];
};
export declare function promptDefaultModel(params: PromptDefaultModelParams): Promise<PromptDefaultModelResult>;
export declare function promptModelAllowlist(params: {
    config: ArenConfig;
    prompter: WizardPrompter;
    message?: string;
    agentDir?: string;
    allowedKeys?: string[];
    initialSelections?: string[];
}): Promise<PromptModelAllowlistResult>;
export declare function applyPrimaryModel(cfg: ArenConfig, model: string): ArenConfig;
export declare function applyModelAllowlist(cfg: ArenConfig, models: string[]): ArenConfig;
export declare function applyModelFallbacksFromSelection(cfg: ArenConfig, selection: string[]): ArenConfig;
export {};
