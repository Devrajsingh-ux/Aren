import type { ArenConfig } from "../../../config/config.js";
import type { WizardPrompter } from "../../../wizard/prompts.js";
import { type ChannelAccessPolicy } from "./channel-access.js";
export declare function configureChannelAccessWithAllowlist<TResolved>(params: {
    cfg: ArenConfig;
    prompter: WizardPrompter;
    label: string;
    currentPolicy: ChannelAccessPolicy;
    currentEntries: string[];
    placeholder: string;
    updatePrompt: boolean;
    setPolicy: (cfg: ArenConfig, policy: ChannelAccessPolicy) => ArenConfig;
    resolveAllowlist: (params: {
        cfg: ArenConfig;
        entries: string[];
    }) => Promise<TResolved>;
    applyAllowlist: (params: {
        cfg: ArenConfig;
        resolved: TResolved;
    }) => ArenConfig;
}): Promise<ArenConfig>;
