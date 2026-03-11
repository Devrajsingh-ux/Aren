//#region src/infra/aren-exec-env.ts
const AREN_CLI_ENV_VAR = "AREN_CLI";
function markArenExecEnv(env) {
	return {
		...env,
		[AREN_CLI_ENV_VAR]: "1"
	};
}
//#endregion
export { markArenExecEnv as t };
