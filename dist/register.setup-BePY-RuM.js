import "./paths-D2b1ZlPX.js";
import { f as defaultRuntime, k as theme } from "./subsystem-ULBy408O.js";
import { S as shortenHomePath } from "./utils-BPSIjeTj.js";
import { Bs as createConfigIO, Zs as writeConfigFile } from "./model-selection-DA9jY7vW.js";
import { D as ensureAgentWorkspace, v as DEFAULT_AGENT_WORKSPACE_DIR } from "./agent-scope-DNzgI8ya.js";
import "./aren-root-bfjLMMSB.js";
import "./logger-CA0GJUS5.js";
import "./exec-CWz9npl6.js";
import "./github-copilot-token-BUViQF8r.js";
import "./boolean-CJxfhBkG.js";
import "./env-CihBdPDv.js";
import "./env-overrides-BFYMGtzR.js";
import "./registry-Dp6A2CQe.js";
import "./skills-CDofKrMT.js";
import "./frontmatter-BvV46-kh.js";
import "./plugins-CDLfb3th.js";
import "./windows-spawn-B100wMOf.js";
import "./redact-BrVhruyp.js";
import "./path-alias-guards-DSd3QJcd.js";
import "./errors-ebiz1bDQ.js";
import { o as resolveSessionTranscriptsDir } from "./paths-BxJjaiEt.js";
import "./chat-envelope-Bb30shgk.js";
import "./call-CgI9dWX_.js";
import "./pairing-token-CX2Wp2hv.js";
import "./onboard-helpers-DmmDpaQj.js";
import "./prompt-style-CMeyh_JZ.js";
import { t as formatDocsLink } from "./links-AwxCZE_q.js";
import { n as runCommandWithRuntime } from "./cli-utils-D7ymHQUA.js";
import "./progress-CNSxaKXg.js";
import "./runtime-guard-B0Z1aFVl.js";
import { t as hasExplicitOptions } from "./command-options-DAgOYNEo.js";
import "./note-khEAEhGt.js";
import "./clack-prompter-BPl0dKWo.js";
import "./onboarding.secret-input-pPIm32JP.js";
import "./onboarding-CmyLNah8.js";
import { n as logConfigUpdated, t as formatConfigPath } from "./logging-BmG8AG67.js";
import { t as onboardCommand } from "./onboard--0RDvBmp.js";
import JSON5 from "json5";
import fs from "node:fs/promises";
//#region src/commands/setup.ts
async function readConfigFileRaw(configPath) {
	try {
		const raw = await fs.readFile(configPath, "utf-8");
		const parsed = JSON5.parse(raw);
		if (parsed && typeof parsed === "object") return {
			exists: true,
			parsed
		};
		return {
			exists: true,
			parsed: {}
		};
	} catch {
		return {
			exists: false,
			parsed: {}
		};
	}
}
async function setupCommand(opts, runtime = defaultRuntime) {
	const desiredWorkspace = typeof opts?.workspace === "string" && opts.workspace.trim() ? opts.workspace.trim() : void 0;
	const configPath = createConfigIO().configPath;
	const existingRaw = await readConfigFileRaw(configPath);
	const cfg = existingRaw.parsed;
	const defaults = cfg.agents?.defaults ?? {};
	const workspace = desiredWorkspace ?? defaults.workspace ?? DEFAULT_AGENT_WORKSPACE_DIR;
	const next = {
		...cfg,
		agents: {
			...cfg.agents,
			defaults: {
				...defaults,
				workspace
			}
		},
		gateway: {
			...cfg.gateway,
			mode: cfg.gateway?.mode ?? "local"
		}
	};
	if (!existingRaw.exists || defaults.workspace !== workspace || cfg.gateway?.mode !== next.gateway?.mode) {
		await writeConfigFile(next);
		if (!existingRaw.exists) runtime.log(`Wrote ${formatConfigPath(configPath)}`);
		else {
			const updates = [];
			if (defaults.workspace !== workspace) updates.push("set agents.defaults.workspace");
			if (cfg.gateway?.mode !== next.gateway?.mode) updates.push("set gateway.mode");
			logConfigUpdated(runtime, {
				path: configPath,
				suffix: updates.length > 0 ? `(${updates.join(", ")})` : void 0
			});
		}
	} else runtime.log(`Config OK: ${formatConfigPath(configPath)}`);
	const ws = await ensureAgentWorkspace({
		dir: workspace,
		ensureBootstrapFiles: !next.agents?.defaults?.skipBootstrap
	});
	runtime.log(`Workspace OK: ${shortenHomePath(ws.dir)}`);
	const sessionsDir = resolveSessionTranscriptsDir();
	await fs.mkdir(sessionsDir, { recursive: true });
	runtime.log(`Sessions OK: ${shortenHomePath(sessionsDir)}`);
}
//#endregion
//#region src/cli/program/register.setup.ts
function registerSetupCommand(program) {
	program.command("setup").description("Initialize ~/.aren/aren.json and the agent workspace").addHelpText("after", () => `\n${theme.muted("Docs:")} ${formatDocsLink("/cli/setup", "docs.aren.ai/cli/setup")}\n`).option("--workspace <dir>", "Agent workspace directory (default: ~/.aren/workspace; stored as agents.defaults.workspace)").option("--wizard", "Run the interactive onboarding wizard", false).option("--non-interactive", "Run the wizard without prompts", false).option("--mode <mode>", "Wizard mode: local|remote").option("--remote-url <url>", "Remote Gateway WebSocket URL").option("--remote-token <token>", "Remote Gateway token (optional)").action(async (opts, command) => {
		await runCommandWithRuntime(defaultRuntime, async () => {
			const hasWizardFlags = hasExplicitOptions(command, [
				"wizard",
				"nonInteractive",
				"mode",
				"remoteUrl",
				"remoteToken"
			]);
			if (opts.wizard || hasWizardFlags) {
				await onboardCommand({
					workspace: opts.workspace,
					nonInteractive: Boolean(opts.nonInteractive),
					mode: opts.mode,
					remoteUrl: opts.remoteUrl,
					remoteToken: opts.remoteToken
				}, defaultRuntime);
				return;
			}
			await setupCommand({ workspace: opts.workspace }, defaultRuntime);
		});
	});
}
//#endregion
export { registerSetupCommand };
