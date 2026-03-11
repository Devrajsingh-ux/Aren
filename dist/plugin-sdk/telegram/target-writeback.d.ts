import type { ArenConfig } from "../config/config.js";
export declare function maybePersistResolvedTelegramTarget(params: {
    cfg: ArenConfig;
    rawTarget: string;
    resolvedChatId: string;
    verbose?: boolean;
}): Promise<void>;
