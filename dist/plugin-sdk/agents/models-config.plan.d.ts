import type { ArenConfig } from "../config/config.js";
export type ModelsJsonPlan = {
    action: "skip";
} | {
    action: "noop";
} | {
    action: "write";
    contents: string;
};
export declare function planArenModelsJson(params: {
    cfg: ArenConfig;
    agentDir: string;
    env: NodeJS.ProcessEnv;
    existingRaw: string;
    existingParsed: unknown;
}): Promise<ModelsJsonPlan>;
