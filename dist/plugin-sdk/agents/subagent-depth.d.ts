import type { ArenConfig } from "../config/config.js";
type SessionDepthEntry = {
    sessionId?: unknown;
    spawnDepth?: unknown;
    spawnedBy?: unknown;
};
export declare function getSubagentDepthFromSessionStore(sessionKey: string | undefined | null, opts?: {
    cfg?: ArenConfig;
    store?: Record<string, SessionDepthEntry>;
}): number;
export {};
