import "./paths-D2b1ZlPX.js";
import { D as colorize, O as isRich, Y as shouldMigrateStateFromPath, k as theme } from "./subsystem-ULBy408O.js";
import { S as shortenHomePath } from "./utils-BPSIjeTj.js";
import { Ks as readConfigFileSnapshot } from "./model-selection-DA9jY7vW.js";
import "./agent-scope-DNzgI8ya.js";
import "./aren-root-bfjLMMSB.js";
import "./logger-CA0GJUS5.js";
import "./exec-CWz9npl6.js";
import "./github-copilot-token-BUViQF8r.js";
import { t as formatCliCommand } from "./command-format-DDx7gsjC.js";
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
import "./paths-BxJjaiEt.js";
import "./chat-envelope-Bb30shgk.js";
import "./call-CgI9dWX_.js";
import "./pairing-token-CX2Wp2hv.js";
import "./exec-approvals-allowlist-BdqNBOHn.js";
import "./exec-safe-bin-runtime-policy-BUUrUO0e.js";
import "./runtime-web-tools-COhGhkGe.js";
import "./plugin-auto-enable-YBBoPCdB.js";
import "./pairing-store-CFgeER6S.js";
import "./command-secret-targets-Bxbg4lFU.js";
import "./prompt-style-CMeyh_JZ.js";
import "./note-khEAEhGt.js";
import { n as formatConfigIssueLines } from "./issue-format-BUT4McfP.js";
import { t as loadAndMaybeMigrateDoctorConfig } from "./doctor-config-flow-CMeH67je.js";
//#region src/cli/program/config-guard.ts
const ALLOWED_INVALID_COMMANDS = new Set([
	"doctor",
	"logs",
	"health",
	"help",
	"status"
]);
const ALLOWED_INVALID_GATEWAY_SUBCOMMANDS = new Set([
	"status",
	"probe",
	"health",
	"discover",
	"call",
	"install",
	"uninstall",
	"start",
	"stop",
	"restart"
]);
let didRunDoctorConfigFlow = false;
let configSnapshotPromise = null;
function resetConfigGuardStateForTests() {
	didRunDoctorConfigFlow = false;
	configSnapshotPromise = null;
}
async function getConfigSnapshot() {
	if (process.env.VITEST === "true") return readConfigFileSnapshot();
	configSnapshotPromise ??= readConfigFileSnapshot();
	return configSnapshotPromise;
}
async function ensureConfigReady(params) {
	const commandPath = params.commandPath ?? [];
	if (!didRunDoctorConfigFlow && shouldMigrateStateFromPath(commandPath)) {
		didRunDoctorConfigFlow = true;
		const runDoctorConfigFlow = async () => loadAndMaybeMigrateDoctorConfig({
			options: { nonInteractive: true },
			confirm: async () => false
		});
		if (!params.suppressDoctorStdout) await runDoctorConfigFlow();
		else {
			const originalStdoutWrite = process.stdout.write.bind(process.stdout);
			const originalSuppressNotes = process.env.AREN_SUPPRESS_NOTES;
			process.stdout.write = (() => true);
			process.env.AREN_SUPPRESS_NOTES = "1";
			try {
				await runDoctorConfigFlow();
			} finally {
				process.stdout.write = originalStdoutWrite;
				if (originalSuppressNotes === void 0) delete process.env.AREN_SUPPRESS_NOTES;
				else process.env.AREN_SUPPRESS_NOTES = originalSuppressNotes;
			}
		}
	}
	const snapshot = await getConfigSnapshot();
	const commandName = commandPath[0];
	const subcommandName = commandPath[1];
	const allowInvalid = commandName ? ALLOWED_INVALID_COMMANDS.has(commandName) || commandName === "gateway" && subcommandName && ALLOWED_INVALID_GATEWAY_SUBCOMMANDS.has(subcommandName) : false;
	const issues = snapshot.exists && !snapshot.valid ? formatConfigIssueLines(snapshot.issues, "-", { normalizeRoot: true }) : [];
	const legacyIssues = snapshot.legacyIssues.length > 0 ? formatConfigIssueLines(snapshot.legacyIssues, "-") : [];
	if (!(snapshot.exists && !snapshot.valid)) return;
	const rich = isRich();
	const muted = (value) => colorize(rich, theme.muted, value);
	const error = (value) => colorize(rich, theme.error, value);
	const heading = (value) => colorize(rich, theme.heading, value);
	const commandText = (value) => colorize(rich, theme.command, value);
	params.runtime.error(heading("Config invalid"));
	params.runtime.error(`${muted("File:")} ${muted(shortenHomePath(snapshot.path))}`);
	if (issues.length > 0) {
		params.runtime.error(muted("Problem:"));
		params.runtime.error(issues.map((issue) => `  ${error(issue)}`).join("\n"));
	}
	if (legacyIssues.length > 0) {
		params.runtime.error(muted("Legacy config keys detected:"));
		params.runtime.error(legacyIssues.map((issue) => `  ${error(issue)}`).join("\n"));
	}
	params.runtime.error("");
	params.runtime.error(`${muted("Run:")} ${commandText(formatCliCommand("aren doctor --fix"))}`);
	if (!allowInvalid) params.runtime.exit(1);
}
const __test__ = { resetConfigGuardStateForTests };
//#endregion
export { __test__, ensureConfigReady };
