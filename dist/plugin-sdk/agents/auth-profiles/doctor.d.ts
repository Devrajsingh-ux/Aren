import type { ArenConfig } from "../../config/config.js";
import type { AuthProfileStore } from "./types.js";
export declare function formatAuthDoctorHint(params: {
    cfg?: ArenConfig;
    store: AuthProfileStore;
    provider: string;
    profileId?: string;
}): string;
