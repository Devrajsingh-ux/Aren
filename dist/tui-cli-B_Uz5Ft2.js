import { f as defaultRuntime, k as theme } from "./subsystem-CdEiPydk.js";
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
import "./tool-display-BqqUXxaL.js";
import "./commands-v2UXLk4j.js";
import "./commands-registry-DLbDVRFK.js";
import "./call-XzWW7mjl.js";
import "./pairing-token-D3tJzl2f.js";
import { t as parseTimeoutMs } from "./parse-timeout-JFdQJWbz.js";
import { t as formatDocsLink } from "./links-DlCjK3My.js";
import { t as runTui } from "./tui-DOJ99vIP.js";
//#region src/cli/tui-cli.ts
function registerTuiCli(program) {
	program.command("tui").description("Open a terminal UI connected to the Gateway").option("--url <url>", "Gateway WebSocket URL (defaults to gateway.remote.url when configured)").option("--token <token>", "Gateway token (if required)").option("--password <password>", "Gateway password (if required)").option("--session <key>", "Session key (default: \"main\", or \"global\" when scope is global)").option("--deliver", "Deliver assistant replies", false).option("--thinking <level>", "Thinking level override").option("--message <text>", "Send an initial message after connecting").option("--timeout-ms <ms>", "Agent timeout in ms (defaults to agents.defaults.timeoutSeconds)").option("--history-limit <n>", "History entries to load", "200").addHelpText("after", () => `\n${theme.muted("Docs:")} ${formatDocsLink("/cli/tui", "docs.aren.ai/cli/tui")}\n`).action(async (opts) => {
		try {
			const timeoutMs = parseTimeoutMs(opts.timeoutMs);
			if (opts.timeoutMs !== void 0 && timeoutMs === void 0) defaultRuntime.error(`warning: invalid --timeout-ms "${String(opts.timeoutMs)}"; ignoring`);
			const historyLimit = Number.parseInt(String(opts.historyLimit ?? "200"), 10);
			await runTui({
				url: opts.url,
				token: opts.token,
				password: opts.password,
				session: opts.session,
				deliver: Boolean(opts.deliver),
				thinking: opts.thinking,
				message: opts.message,
				timeoutMs,
				historyLimit: Number.isNaN(historyLimit) ? void 0 : historyLimit
			});
		} catch (err) {
			defaultRuntime.error(String(err));
			defaultRuntime.exit(1);
		}
	});
}
//#endregion
export { registerTuiCli };
