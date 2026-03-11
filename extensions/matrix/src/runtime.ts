import { createPluginRuntimeStore } from "aren/plugin-sdk/compat";
import type { PluginRuntime } from "aren/plugin-sdk/matrix";

const { setRuntime: setMatrixRuntime, getRuntime: getMatrixRuntime } =
  createPluginRuntimeStore<PluginRuntime>("Matrix runtime not initialized");
export { getMatrixRuntime, setMatrixRuntime };
