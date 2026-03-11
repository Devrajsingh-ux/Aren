import { createPluginRuntimeStore } from "aren/plugin-sdk/compat";
import type { PluginRuntime } from "aren/plugin-sdk/signal";

const { setRuntime: setSignalRuntime, getRuntime: getSignalRuntime } =
  createPluginRuntimeStore<PluginRuntime>("Signal runtime not initialized");
export { getSignalRuntime, setSignalRuntime };
