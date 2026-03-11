import type { ArenConfig } from "../config/config.js";
import type { WizardPrompter } from "../wizard/prompts.js";
export type PromptAccountIdParams = {
    cfg: ArenConfig;
    prompter: WizardPrompter;
    label: string;
    currentId?: string;
    listAccountIds: (cfg: ArenConfig) => string[];
    defaultAccountId: string;
};
export declare function promptAccountId(params: PromptAccountIdParams): Promise<string>;
