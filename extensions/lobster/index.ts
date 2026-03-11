import type {
  AnyAgentTool,
  ArenPluginApi,
  ArenPluginToolFactory,
} from "aren/plugin-sdk/lobster";
import { createLobsterTool } from "./src/lobster-tool.js";

export default function register(api: ArenPluginApi) {
  api.registerTool(
    ((ctx) => {
      if (ctx.sandboxed) {
        return null;
      }
      return createLobsterTool(api) as AnyAgentTool;
    }) as ArenPluginToolFactory,
    { optional: true },
  );
}
