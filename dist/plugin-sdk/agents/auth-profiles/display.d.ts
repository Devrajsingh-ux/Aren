import type { ArenConfig } from "../../config/config.js";
import type { AuthProfileStore } from "./types.js";
export declare function resolveAuthProfileDisplayLabel(params: {
    cfg?: ArenConfig;
    store: AuthProfileStore;
    profileId: string;
}): string;
