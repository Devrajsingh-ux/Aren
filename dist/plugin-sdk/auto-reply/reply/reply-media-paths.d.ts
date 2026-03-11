import type { ArenConfig } from "../../config/config.js";
import type { ReplyPayload } from "../types.js";
export declare function createReplyMediaPathNormalizer(params: {
    cfg: ArenConfig;
    sessionKey?: string;
    workspaceDir: string;
}): (payload: ReplyPayload) => Promise<ReplyPayload>;
