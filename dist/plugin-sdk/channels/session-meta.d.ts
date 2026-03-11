import type { MsgContext } from "../auto-reply/templating.js";
import type { ArenConfig } from "../config/config.js";
export declare function recordInboundSessionMetaSafe(params: {
    cfg: ArenConfig;
    agentId: string;
    sessionKey: string;
    ctx: MsgContext;
    onError?: (error: unknown) => void;
}): Promise<void>;
