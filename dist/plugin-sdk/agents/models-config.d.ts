import { type ArenConfig } from "../config/config.js";
export declare function ensureArenModelsJson(config?: ArenConfig, agentDirOverride?: string): Promise<{
    agentDir: string;
    wrote: boolean;
}>;
