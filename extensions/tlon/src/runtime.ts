import { createPluginRuntimeStore } from "aren/plugin-sdk/compat";
import type { PluginRuntime } from "aren/plugin-sdk/tlon";

const { setRuntime: setTlonRuntime, getRuntime: getTlonRuntime } =
  createPluginRuntimeStore<PluginRuntime>("Tlon runtime not initialized");
export { getTlonRuntime, setTlonRuntime };
