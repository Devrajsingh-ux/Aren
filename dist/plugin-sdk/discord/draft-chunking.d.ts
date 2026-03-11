import type { ArenConfig } from "../config/config.js";
export declare function resolveDiscordDraftStreamingChunking(cfg: ArenConfig | undefined, accountId?: string | null): {
    minChars: number;
    maxChars: number;
    breakPreference: "paragraph" | "newline" | "sentence";
};
