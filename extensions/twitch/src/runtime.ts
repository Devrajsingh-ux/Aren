import { createPluginRuntimeStore } from "aren/plugin-sdk/compat";
import type { PluginRuntime } from "aren/plugin-sdk/twitch";

const { setRuntime: setTwitchRuntime, getRuntime: getTwitchRuntime } =
  createPluginRuntimeStore<PluginRuntime>("Twitch runtime not initialized");
export { getTwitchRuntime, setTwitchRuntime };
