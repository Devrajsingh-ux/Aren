import type { MsgContext } from "../auto-reply/templating.js";
import type { ArenConfig } from "../config/config.js";
export type LinkUnderstandingResult = {
    urls: string[];
    outputs: string[];
};
export declare function runLinkUnderstanding(params: {
    cfg: ArenConfig;
    ctx: MsgContext;
    message?: string;
}): Promise<LinkUnderstandingResult>;
