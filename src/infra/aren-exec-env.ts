export const AREN_CLI_ENV_VAR = "AREN_CLI";
export const AREN_CLI_ENV_VALUE = "1";

export function markArenExecEnv<T extends Record<string, string | undefined>>(env: T): T {
  return {
    ...env,
    [AREN_CLI_ENV_VAR]: AREN_CLI_ENV_VALUE,
  };
}

export function ensureArenExecMarkerOnProcess(
  env: NodeJS.ProcessEnv = process.env,
): NodeJS.ProcessEnv {
  env[AREN_CLI_ENV_VAR] = AREN_CLI_ENV_VALUE;
  return env;
}
