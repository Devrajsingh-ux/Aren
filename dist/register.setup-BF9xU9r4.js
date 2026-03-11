import { f as defaultRuntime, k as theme } from "./subsystem-CdEiPydk.js";
import "./paths-AN4fxE2v.js";
import "./boolean-BHdNsbzF.js";
import { Ho as writeConfigFile, jo as createConfigIO } from "./auth-profiles-Cmb2hfx9.js";
import { D as ensureAgentWorkspace, v as DEFAULT_AGENT_WORKSPACE_DIR } from "./agent-scope-1MH9tZqP.js";
import { x as shortenHomePath } from "./utils-DQoqsrdh.js";
import "./boundary-file-read-CcBHg_z-.js";
import "./logger-DiXTr3N2.js";
import "./exec-CWYznyYC.js";
import "./github-copilot-token-Cs95REKb.js";
import "./env-overrides-B5T_NnC7.js";
import "./version-Bq4hqdne.js";
import "./registry-Dcnoe0UQ.js";
import "./skills-CoKWqCu4.js";
import "./frontmatter-DuuDPvFX.js";
import "./plugins-jvGaqzho.js";
import "./windows-spawn-Be--5o1V.js";
import "./redact-CZC6oLVU.js";
import "./path-alias-guards-DdKgwxuM.js";
import "./errors-BD7lAHki.js";
import { o as resolveSessionTranscriptsDir } from "./paths-C9WwdsLV.js";
import "./chat-envelope-CMy3FwoG.js";
import "./call-XzWW7mjl.js";
import "./pairing-token-D3tJzl2f.js";
import "./onboard-helpers-Cy7-SZ0Q.js";
import "./prompt-style-Bj5XCJKU.js";
import { t as formatDocsLink } from "./links-DlCjK3My.js";
import { n as runCommandWithRuntime } from "./cli-utils-BJ8M1Txf.js";
import "./progress-DqGl5A62.js";
import { t as hasExplicitOptions } from "./command-options-B6in0Ycw.js";
import "./note-Cwxwk1vf.js";
import "./clack-prompter-C8m1EVKa.js";
import "./runtime-guard-Ckf7BxuP.js";
import "./onboarding.secret-input-Ca6ka4GV.js";
import "./onboarding-FnwDAu6y.js";
import { n as logConfigUpdated, t as formatConfigPath } from "./logging-CpIDfkyU.js";
import { t as onboardCommand } from "./onboard-CuCEazZ9.js";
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
