import type { ArenConfig } from "../config/config.js";
export declare const GOOGLE_GEMINI_DEFAULT_MODEL = "google/gemini-3.1-pro-preview";
export declare function applyGoogleGeminiModelDefault(cfg: ArenConfig): {
    next: ArenConfig;
    changed: boolean;
};
