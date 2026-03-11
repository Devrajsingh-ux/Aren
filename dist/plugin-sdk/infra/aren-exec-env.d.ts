export declare const AREN_CLI_ENV_VAR = "AREN_CLI";
export declare const AREN_CLI_ENV_VALUE = "1";
export declare function markArenExecEnv<T extends Record<string, string | undefined>>(env: T): T;
export declare function ensureArenExecMarkerOnProcess(env?: NodeJS.ProcessEnv): NodeJS.ProcessEnv;
