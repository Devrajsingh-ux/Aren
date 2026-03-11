import type { ArenConfig } from "../config/config.js";
export type BrowserControlAuth = {
    token?: string;
    password?: string;
};
export declare function resolveBrowserControlAuth(cfg: ArenConfig | undefined, env?: NodeJS.ProcessEnv): BrowserControlAuth;
export declare function ensureBrowserControlAuth(params: {
    cfg: ArenConfig;
    env?: NodeJS.ProcessEnv;
}): Promise<{
    auth: BrowserControlAuth;
    generatedToken?: string;
}>;
