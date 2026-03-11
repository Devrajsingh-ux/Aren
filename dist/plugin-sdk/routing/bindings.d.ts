import type { ArenConfig } from "../config/config.js";
import type { AgentRouteBinding } from "../config/types.agents.js";
export declare function listBindings(cfg: ArenConfig): AgentRouteBinding[];
export declare function listBoundAccountIds(cfg: ArenConfig, channelId: string): string[];
export declare function resolveDefaultAgentBoundAccountId(cfg: ArenConfig, channelId: string): string | null;
export declare function buildChannelAccountBindings(cfg: ArenConfig): Map<string, Map<string, string[]>>;
export declare function resolvePreferredAccountId(params: {
    accountIds: string[];
    defaultAccountId: string;
    boundAccounts: string[];
}): string;
