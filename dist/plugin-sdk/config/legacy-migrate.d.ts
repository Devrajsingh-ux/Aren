import type { ArenConfig } from "./types.js";
export declare function migrateLegacyConfig(raw: unknown): {
    config: ArenConfig | null;
    changes: string[];
};
