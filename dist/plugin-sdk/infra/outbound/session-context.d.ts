import type { ArenConfig } from "../../config/config.js";
export type OutboundSessionContext = {
    /** Canonical session key used for internal hook dispatch. */
    key?: string;
    /** Active agent id used for workspace-scoped media roots. */
    agentId?: string;
};
export declare function buildOutboundSessionContext(params: {
    cfg: ArenConfig;
    sessionKey?: string | null;
    agentId?: string | null;
}): OutboundSessionContext | undefined;
