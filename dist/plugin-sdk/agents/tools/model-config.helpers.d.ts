import type { ArenConfig } from "../../config/config.js";
export declare function resolveDefaultModelRef(cfg?: ArenConfig): {
    provider: string;
    model: string;
};
export declare function hasAuthForProvider(params: {
    provider: string;
    agentDir: string;
}): boolean;
