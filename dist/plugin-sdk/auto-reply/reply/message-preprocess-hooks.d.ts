import type { ArenConfig } from "../../config/config.js";
import type { FinalizedMsgContext } from "../templating.js";
export declare function emitPreAgentMessageHooks(params: {
    ctx: FinalizedMsgContext;
    cfg: ArenConfig;
    isFastTestEnv: boolean;
}): void;
