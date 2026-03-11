import { _ as danger, f as defaultRuntime, k as theme } from "./subsystem-CdEiPydk.js";
import "./paths-AN4fxE2v.js";
import "./boolean-BHdNsbzF.js";
import "./auth-profiles-Cmb2hfx9.js";
import "./agent-scope-1MH9tZqP.js";
import "./utils-DQoqsrdh.js";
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
import "./paths-C9WwdsLV.js";
import "./chat-envelope-CMy3FwoG.js";
import "./call-XzWW7mjl.js";
import "./pairing-token-D3tJzl2f.js";
import { t as formatDocsLink } from "./links-DlCjK3My.js";
import "./progress-DqGl5A62.js";
import { n as callGatewayFromCli, t as addGatewayClientOptions } from "./gateway-rpc-Ckx3acdz.js";
//#region src/cli/system-cli.ts
const normalizeWakeMode = (raw) => {
	const mode = typeof raw === "string" ? raw.trim() : "";
	if (!mode) return "next-heartbeat";
	if (mode === "now" || mode === "next-heartbeat") return mode;
	throw new Error("--mode must be now or next-heartbeat");
};
async function runSystemGatewayCommand(opts, action, successText) {
	try {
		const result = await action();
		if (opts.json || successText === void 0) defaultRuntime.log(JSON.stringify(result, null, 2));
		else defaultRuntime.log(successText);
	} catch (err) {
		defaultRuntime.error(danger(String(err)));
		defaultRuntime.exit(1);
	}
}
function registerSystemCli(program) {
	const system = program.command("system").description("System tools (events, heartbeat, presence)").addHelpText("after", () => `\n${theme.muted("Docs:")} ${formatDocsLink("/cli/system", "docs.aren.ai/cli/system")}\n`);
	addGatewayClientOptions(system.command("event").description("Enqueue a system event and optionally trigger a heartbeat").requiredOption("--text <text>", "System event text").option("--mode <mode>", "Wake mode (now|next-heartbeat)", "next-heartbeat").option("--json", "Output JSON", false)).action(async (opts) => {
		await runSystemGatewayCommand(opts, async () => {
			const text = typeof opts.text === "string" ? opts.text.trim() : "";
			if (!text) throw new Error("--text is required");
			return await callGatewayFromCli("wake", opts, {
				mode: normalizeWakeMode(opts.mode),
				text
			}, { expectFinal: false });
		}, "ok");
	});
	const heartbeat = system.command("heartbeat").description("Heartbeat controls");
	addGatewayClientOptions(heartbeat.command("last").description("Show the last heartbeat event").option("--json", "Output JSON", false)).action(async (opts) => {
		await runSystemGatewayCommand(opts, async () => {
			return await callGatewayFromCli("last-heartbeat", opts, void 0, { expectFinal: false });
		});
	});
	addGatewayClientOptions(heartbeat.command("enable").description("Enable heartbeats").option("--json", "Output JSON", false)).action(async (opts) => {
		await runSystemGatewayCommand(opts, async () => {
			return await callGatewayFromCli("set-heartbeats", opts, { enabled: true }, { expectFinal: false });
		});
	});
	addGatewayClientOptions(heartbeat.command("disable").description("Disable heartbeats").option("--json", "Output JSON", false)).action(async (opts) => {
		await runSystemGatewayCommand(opts, async () => {
			return await callGatewayFromCli("set-heartbeats", opts, { enabled: false }, { expectFinal: false });
		});
	});
	addGatewayClientOptions(system.command("presence").description("List system presence entries").option("--json", "Output JSON", false)).action(async (opts) => {
		await runSystemGatewayCommand(opts, async () => {
			return await callGatewayFromCli("system-presence", opts, void 0, { expectFinal: false });
		});
	});
}
//#endregion
export { registerSystemCli };
