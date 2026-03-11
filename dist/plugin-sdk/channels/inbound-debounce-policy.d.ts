import type { CommandNormalizeOptions } from "../auto-reply/commands-registry.js";
import { createInboundDebouncer, type InboundDebounceCreateParams } from "../auto-reply/inbound-debounce.js";
import type { ArenConfig } from "../config/types.js";
export declare function shouldDebounceTextInbound(params: {
    text: string | null | undefined;
    cfg: ArenConfig;
    hasMedia?: boolean;
    commandOptions?: CommandNormalizeOptions;
    allowDebounce?: boolean;
}): boolean;
export declare function createChannelInboundDebouncer<T>(params: Omit<InboundDebounceCreateParams<T>, "debounceMs"> & {
    cfg: ArenConfig;
    channel: string;
    debounceMsOverride?: number;
}): {
    debounceMs: number;
    debouncer: ReturnType<typeof createInboundDebouncer<T>>;
};
