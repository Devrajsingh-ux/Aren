import { G as getFlagValue, J as getVerboseFlag, K as getPositiveIntFlagValue, U as getCommandPathWithRootOptions, W as getCommandPositionalsWithRootOptions, X as hasHelpOrVersion, Y as hasFlag, f as defaultRuntime, nt as isValueToken, q as getPrimaryCommand, r as enableConsoleCapture } from "./subsystem-CdEiPydk.js";
import "./paths-AN4fxE2v.js";
import "./boolean-BHdNsbzF.js";
import { c as applyCliProfileEnv, i as isTruthyEnvValue, l as parseCliProfileArgs, o as normalizeEnv, s as normalizeWindowsArgv } from "./entry.js";
import { Tc as loadDotEnv } from "./auth-profiles-Cmb2hfx9.js";
import "./agent-scope-1MH9tZqP.js";
import "./utils-DQoqsrdh.js";
import "./boundary-file-read-CcBHg_z-.js";
import "./logger-DiXTr3N2.js";
import "./exec-CWYznyYC.js";
import "./github-copilot-token-Cs95REKb.js";
import "./env-overrides-B5T_NnC7.js";
import { t as VERSION } from "./version-Bq4hqdne.js";
import "./registry-Dcnoe0UQ.js";
import "./skills-CoKWqCu4.js";
import "./frontmatter-DuuDPvFX.js";
import "./plugins-jvGaqzho.js";
import "./windows-spawn-Be--5o1V.js";
import "./redact-CZC6oLVU.js";
import "./path-alias-guards-DdKgwxuM.js";
import { i as formatUncaughtError } from "./errors-BD7lAHki.js";
import "./send-MsSpUL5l.js";
import "./send-B_RhZT9I.js";
import "./compact-Uy_zPBZS.js";
import "./paths-C9WwdsLV.js";
import "./chat-envelope-CMy3FwoG.js";
import "./models-config-vjjNcvro.js";
import "./tokens-Cqii3rAP.js";
import "./with-timeout-BarYeKJJ.js";
import "./deliver-bR81ptMX.js";
import "./diagnostic-Cp2askTs.js";
import "./send-D_ne9gxm.js";
import "./pi-model-discovery-NTtdDgSi.js";
import "./exec-approvals-allowlist-DWZNgHM4.js";
import "./exec-safe-bin-runtime-policy-Dst2z2o1.js";
import "./model-catalog-6nXehpDr.js";
import "./fetch-DuttOc5x.js";
import { _ as installUnhandledRejectionHandler } from "./audio-transcription-runner-BYNLhZbS.js";
import "./fetch-guard-D0NlF06J.js";
import "./image-CbNc-VWd.js";
import "./tool-display-BqqUXxaL.js";
import "./api-key-rotation-BNd50XnE.js";
import "./proxy-fetch-U5Q52DOm.js";
import "./ir-CiVgimR7.js";
import "./render-Cfr3_rG3.js";
import "./target-errors-GU3lm4OK.js";
import "./commands-v2UXLk4j.js";
import "./commands-registry-DLbDVRFK.js";
import "./session-cost-usage-BnUGXag3.js";
import "./session-utils-DeaDIbIp.js";
import "./sqlite-BS3lJvJY.js";
import "./call-XzWW7mjl.js";
import "./pairing-token-D3tJzl2f.js";
import "./fetch-DyKhHC1D.js";
import "./pairing-store-DU5E4APf.js";
import "./exec-approvals-L3dtIg27.js";
import "./nodes-screen-CVbN12de.js";
import "./restart-DVnjJd-9.js";
import "./system-run-command-ByMTNx90.js";
import "./skill-commands-4qiwAbYz.js";
import "./pi-tools.policy-HakeDMjs.js";
import "./workspace-dirs-7oRuNNoP.js";
import "./channel-activity-DEskbwtR.js";
import "./tables-CeWnThq7.js";
import "./runtime-web-tools-CCT9zgIM.js";
import "./runtime-wUrp9bEN.js";
import "./runtime-lifecycle-BTVNX2wj.js";
import "./stagger-DNoDJ-gJ.js";
import "./channel-selection-CcMTvdVB.js";
import "./plugin-auto-enable-B20m4h7C.js";
import "./send-DsV29kwS.js";
import "./outbound-attachment-Dh8YSgsF.js";
import "./delivery-queue-CIQCsNwd.js";
import "./send-DUYBzVRF.js";
import "./fetch-BvvSUX8c.js";
import "./timeouts-BxIRgyn2.js";
import "./command-secret-targets-ZiJ0ZuoV.js";
import "./connection-auth-D9kuWHsW.js";
import "./onboard-helpers-Cy7-SZ0Q.js";
import "./prompt-style-Bj5XCJKU.js";
import "./pairing-labels-jg8pc2YG.js";
import "./search-manager-0NsQ1gjV.js";
import "./manager-B3Jn3gYJ.js";
import "./memory-cli-BpV-kk8e.js";
import "./links-DlCjK3My.js";
import "./cli-utils-BJ8M1Txf.js";
import "./help-format-CNWQxJat.js";
import "./progress-DqGl5A62.js";
import { t as ensureArenCliOnPath } from "./path-env-C7ylpIsQ.js";
import "./note-Cwxwk1vf.js";
import "./issue-format-DWaGjjPV.js";
import { t as ensurePluginRegistryLoaded } from "./plugin-registry-DStRPvrh.js";
import { t as assertSupportedRuntime } from "./runtime-guard-Ckf7BxuP.js";
import { t as emitCliBanner } from "./banner-C1fxCd5M.js";
import "./doctor-config-flow-D_wYYR5z.js";
import { n as ensureConfigReady } from "./config-guard-BIAS_0xG.js";
import process$1 from "node:process";
import "node:url";
//#region src/cli/program/routes.ts
const routeHealth = {
	match: (path) => path[0] === "health",
	loadPlugins: (argv) => !hasFlag(argv, "--json"),
	run: async (argv) => {
		const json = hasFlag(argv, "--json");
		const verbose = getVerboseFlag(argv, { includeDebug: true });
		const timeoutMs = getPositiveIntFlagValue(argv, "--timeout");
		if (timeoutMs === null) return false;
		const { healthCommand } = await import("./health-BL-ixcps.js").then((n) => n.i);
		await healthCommand({
			json,
			timeoutMs,
			verbose
		}, defaultRuntime);
		return true;
	}
};
const routeStatus = {
	match: (path) => path[0] === "status",
	loadPlugins: true,
	run: async (argv) => {
		const json = hasFlag(argv, "--json");
		const deep = hasFlag(argv, "--deep");
		const all = hasFlag(argv, "--all");
		const usage = hasFlag(argv, "--usage");
		const verbose = getVerboseFlag(argv, { includeDebug: true });
		const timeoutMs = getPositiveIntFlagValue(argv, "--timeout");
		if (timeoutMs === null) return false;
		const { statusCommand } = await import("./status-DCVOdlg9.js").then((n) => n.t);
		await statusCommand({
			json,
			deep,
			all,
			usage,
			timeoutMs,
			verbose
		}, defaultRuntime);
		return true;
	}
};
const routeSessions = {
	match: (path) => path[0] === "sessions" && !path[1],
	run: async (argv) => {
		const json = hasFlag(argv, "--json");
		const allAgents = hasFlag(argv, "--all-agents");
		const agent = getFlagValue(argv, "--agent");
		if (agent === null) return false;
		const store = getFlagValue(argv, "--store");
		if (store === null) return false;
		const active = getFlagValue(argv, "--active");
		if (active === null) return false;
		const { sessionsCommand } = await import("./sessions-cOWkac5K.js").then((n) => n.n);
		await sessionsCommand({
			json,
			store,
			agent,
			allAgents,
			active
		}, defaultRuntime);
		return true;
	}
};
const routeAgentsList = {
	match: (path) => path[0] === "agents" && path[1] === "list",
	run: async (argv) => {
		const json = hasFlag(argv, "--json");
		const bindings = hasFlag(argv, "--bindings");
		const { agentsListCommand } = await import("./agents-sCkXUQ-1.js").then((n) => n.t);
		await agentsListCommand({
			json,
			bindings
		}, defaultRuntime);
		return true;
	}
};
const routeMemoryStatus = {
	match: (path) => path[0] === "memory" && path[1] === "status",
	run: async (argv) => {
		const agent = getFlagValue(argv, "--agent");
		if (agent === null) return false;
		const json = hasFlag(argv, "--json");
		const deep = hasFlag(argv, "--deep");
		const index = hasFlag(argv, "--index");
		const verbose = hasFlag(argv, "--verbose");
		const { runMemoryStatus } = await import("./memory-cli-BpV-kk8e.js").then((n) => n.t);
		await runMemoryStatus({
			agent,
			json,
			deep,
			index,
			verbose
		});
		return true;
	}
};
function getFlagValues(argv, name) {
	const values = [];
	const args = argv.slice(2);
	for (let i = 0; i < args.length; i += 1) {
		const arg = args[i];
		if (!arg || arg === "--") break;
		if (arg === name) {
			const next = args[i + 1];
			if (!isValueToken(next)) return null;
			values.push(next);
			i += 1;
			continue;
		}
		if (arg.startsWith(`${name}=`)) {
			const value = arg.slice(name.length + 1).trim();
			if (!value) return null;
			values.push(value);
		}
	}
	return values;
}
const routes = [
	routeHealth,
	routeStatus,
	routeSessions,
	routeAgentsList,
	routeMemoryStatus,
	{
		match: (path) => path[0] === "config" && path[1] === "get",
		run: async (argv) => {
			const positionals = getCommandPositionalsWithRootOptions(argv, {
				commandPath: ["config", "get"],
				booleanFlags: ["--json"]
			});
			if (!positionals || positionals.length !== 1) return false;
			const pathArg = positionals[0];
			if (!pathArg) return false;
			const json = hasFlag(argv, "--json");
			const { runConfigGet } = await import("./config-cli-khSSCQWZ.js");
			await runConfigGet({
				path: pathArg,
				json
			});
			return true;
		}
	},
	{
		match: (path) => path[0] === "config" && path[1] === "unset",
		run: async (argv) => {
			const positionals = getCommandPositionalsWithRootOptions(argv, { commandPath: ["config", "unset"] });
			if (!positionals || positionals.length !== 1) return false;
			const pathArg = positionals[0];
			if (!pathArg) return false;
			const { runConfigUnset } = await import("./config-cli-khSSCQWZ.js");
			await runConfigUnset({ path: pathArg });
			return true;
		}
	},
	{
		match: (path) => path[0] === "models" && path[1] === "list",
		run: async (argv) => {
			const provider = getFlagValue(argv, "--provider");
			if (provider === null) return false;
			const all = hasFlag(argv, "--all");
			const local = hasFlag(argv, "--local");
			const json = hasFlag(argv, "--json");
			const plain = hasFlag(argv, "--plain");
			const { modelsListCommand } = await import("./models-C9EXk9bv.js").then((n) => n.t);
			await modelsListCommand({
				all,
				local,
				provider,
				json,
				plain
			}, defaultRuntime);
			return true;
		}
	},
	{
		match: (path) => path[0] === "models" && path[1] === "status",
		run: async (argv) => {
			const probeProvider = getFlagValue(argv, "--probe-provider");
			if (probeProvider === null) return false;
			const probeTimeout = getFlagValue(argv, "--probe-timeout");
			if (probeTimeout === null) return false;
			const probeConcurrency = getFlagValue(argv, "--probe-concurrency");
			if (probeConcurrency === null) return false;
			const probeMaxTokens = getFlagValue(argv, "--probe-max-tokens");
			if (probeMaxTokens === null) return false;
			const agent = getFlagValue(argv, "--agent");
			if (agent === null) return false;
			const probeProfileValues = getFlagValues(argv, "--probe-profile");
			if (probeProfileValues === null) return false;
			const probeProfile = probeProfileValues.length === 0 ? void 0 : probeProfileValues.length === 1 ? probeProfileValues[0] : probeProfileValues;
			const json = hasFlag(argv, "--json");
			const plain = hasFlag(argv, "--plain");
			const check = hasFlag(argv, "--check");
			const probe = hasFlag(argv, "--probe");
			const { modelsStatusCommand } = await import("./models-C9EXk9bv.js").then((n) => n.t);
			await modelsStatusCommand({
				json,
				plain,
				check,
				probe,
				probeProvider,
				probeProfile,
				probeTimeout,
				probeConcurrency,
				probeMaxTokens,
				agent
			}, defaultRuntime);
			return true;
		}
	}
];
function findRoutedCommand(path) {
	for (const route of routes) if (route.match(path)) return route;
	return null;
}
//#endregion
//#region src/cli/route.ts
async function prepareRoutedCommand(params) {
	const suppressDoctorStdout = hasFlag(params.argv, "--json");
	emitCliBanner(VERSION, { argv: params.argv });
	await ensureConfigReady({
		runtime: defaultRuntime,
		commandPath: params.commandPath,
		...suppressDoctorStdout ? { suppressDoctorStdout: true } : {}
	});
	if (typeof params.loadPlugins === "function" ? params.loadPlugins(params.argv) : params.loadPlugins) ensurePluginRegistryLoaded();
}
async function tryRouteCli(argv) {
	if (isTruthyEnvValue(process.env.AREN_DISABLE_ROUTE_FIRST)) return false;
	if (hasHelpOrVersion(argv)) return false;
	const path = getCommandPathWithRootOptions(argv, 2);
	if (!path[0]) return false;
	const route = findRoutedCommand(path);
	if (!route) return false;
	await prepareRoutedCommand({
		argv,
		commandPath: path,
		loadPlugins: route.loadPlugins
	});
	return route.run(argv);
}
//#endregion
//#region src/cli/run-main.ts
async function closeCliMemoryManagers() {
	try {
		const { closeAllMemorySearchManagers } = await import("./search-manager-0NsQ1gjV.js").then((n) => n.n);
		await closeAllMemorySearchManagers();
	} catch {}
}
function rewriteUpdateFlagArgv(argv) {
	const index = argv.indexOf("--update");
	if (index === -1) return argv;
	const next = [...argv];
	next.splice(index, 1, "update");
	return next;
}
function shouldSkipPluginCommandRegistration(params) {
	if (params.hasBuiltinPrimary) return true;
	if (!params.primary) return hasHelpOrVersion(params.argv);
	return false;
}
function shouldEnsureCliPath(argv) {
	if (hasHelpOrVersion(argv)) return false;
	const [primary, secondary] = getCommandPathWithRootOptions(argv, 2);
	if (!primary) return true;
	if (primary === "status" || primary === "health" || primary === "sessions") return false;
	if (primary === "config" && (secondary === "get" || secondary === "unset")) return false;
	if (primary === "models" && (secondary === "list" || secondary === "status")) return false;
	return true;
}
async function runCli(argv = process$1.argv) {
	let normalizedArgv = normalizeWindowsArgv(argv);
	const parsedProfile = parseCliProfileArgs(normalizedArgv);
	if (!parsedProfile.ok) throw new Error(parsedProfile.error);
	if (parsedProfile.profile) applyCliProfileEnv({ profile: parsedProfile.profile });
	normalizedArgv = parsedProfile.argv;
	loadDotEnv({ quiet: true });
	normalizeEnv();
	if (shouldEnsureCliPath(normalizedArgv)) ensureArenCliOnPath();
	assertSupportedRuntime();
	try {
		if (await tryRouteCli(normalizedArgv)) return;
		enableConsoleCapture();
		const { buildProgram } = await import("./program-Cw3u0aZG.js");
		const program = buildProgram();
		installUnhandledRejectionHandler();
		process$1.on("uncaughtException", (error) => {
			console.error("[aren] Uncaught exception:", formatUncaughtError(error));
			process$1.exit(1);
		});
		const parseArgv = rewriteUpdateFlagArgv(normalizedArgv);
		const primary = getPrimaryCommand(parseArgv);
		if (primary) {
			const { getProgramContext } = await import("./program-context-wXYyRFfw.js").then((n) => n.n);
			const ctx = getProgramContext(program);
			if (ctx) {
				const { registerCoreCliByName } = await import("./command-registry-f0YaKnaH.js").then((n) => n.t);
				await registerCoreCliByName(program, ctx, primary, parseArgv);
			}
			const { registerSubCliByName } = await import("./register.subclis-Bqx0OPJ1.js").then((n) => n.a);
			await registerSubCliByName(program, primary);
		}
		if (!shouldSkipPluginCommandRegistration({
			argv: parseArgv,
			primary,
			hasBuiltinPrimary: primary !== null && program.commands.some((command) => command.name() === primary)
		})) {
			const { registerPluginCliCommands } = await import("./cli-C-9O-TO4.js");
			const { loadValidatedConfigForPluginRegistration } = await import("./register.subclis-Bqx0OPJ1.js").then((n) => n.a);
			const config = await loadValidatedConfigForPluginRegistration();
			if (config) registerPluginCliCommands(program, config);
		}
		await program.parseAsync(parseArgv);
	} finally {
		await closeCliMemoryManagers();
	}
}
//#endregion
export { runCli };
