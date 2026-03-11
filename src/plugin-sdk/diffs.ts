// Narrow plugin-sdk surface for the bundled diffs plugin.
// Keep this list additive and scoped to symbols used under extensions/diffs.

export type { ArenConfig } from "../config/config.js";
export { resolvePreferredArenTmpDir } from "../infra/tmp-aren-dir.js";
export type {
  AnyAgentTool,
  ArenPluginApi,
  ArenPluginConfigSchema,
  PluginLogger,
} from "../plugins/types.js";
