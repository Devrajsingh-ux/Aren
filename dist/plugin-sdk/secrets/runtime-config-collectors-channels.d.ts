import type { ArenConfig } from "../config/config.js";
import { type ResolverContext, type SecretDefaults } from "./runtime-shared.js";
export declare function collectChannelConfigAssignments(params: {
    config: ArenConfig;
    defaults: SecretDefaults | undefined;
    context: ResolverContext;
}): void;
