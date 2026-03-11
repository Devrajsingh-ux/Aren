import type { ArenConfig } from "./config.js";

export function ensurePluginAllowlisted(cfg: ArenConfig, pluginId: string): ArenConfig {
  const allow = cfg.plugins?.allow;
  if (!Array.isArray(allow) || allow.includes(pluginId)) {
    return cfg;
  }
  return {
    ...cfg,
    plugins: {
      ...cfg.plugins,
      allow: [...allow, pluginId],
    },
  };
}
