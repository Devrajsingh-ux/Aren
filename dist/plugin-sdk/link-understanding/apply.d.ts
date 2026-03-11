import type { MsgContext } from "../auto-reply/templating.js";
import type { ArenConfig } from "../config/config.js";
export type ApplyLinkUnderstandingResult = {
    outputs: string[];
    urls: string[];
};
export declare function applyLinkUnderstanding(params: {
    ctx: MsgContext;
    cfg: ArenConfig;
}): Promise<ApplyLinkUnderstandingResult>;
