import type { ArenConfig } from "../config/config.js";
export declare const OPENCODE_ZEN_DEFAULT_MODEL = "opencode/claude-opus-4-6";
export declare function applyOpencodeZenModelDefault(cfg: ArenConfig): {
    next: ArenConfig;
    changed: boolean;
};
