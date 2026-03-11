import "./paths-D2b1ZlPX.js";
import { t as createSubsystemLogger } from "./subsystem-ULBy408O.js";
import "./utils-BPSIjeTj.js";
import { Us as loadConfig } from "./model-selection-DA9jY7vW.js";
import { S as loadArenPlugins } from "./reply-BVM0ZA-h.js";
import { d as resolveAgentWorkspaceDir, f as resolveDefaultAgentId } from "./agent-scope-DNzgI8ya.js";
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
import "./send-CDPusMgf.js";
import "./send-B18Odyw4.js";
import "./paths-BxJjaiEt.js";
import "./chat-envelope-Bb30shgk.js";
import "./audio-transcription-runner-BhL9-_aJ.js";
import "./image-CiZuo5FL.js";
import "./models-config-D_L4rGXc.js";
import "./tool-display-DwDGPzB3.js";
import "./fetch-guard-CI2Uz27p.js";
import "./api-key-rotation-O7ZBccUT.js";
import "./local-roots-Cp-3TlqI.js";
import "./model-catalog-Bj_aFTEb.js";
import "./proxy-fetch-Q7z9h7UU.js";
import "./tokens-CwcXl-0h.js";
import "./deliver-DEjQNuaQ.js";
import "./commands-BBi9cBRO.js";
import "./commands-registry-CX-IQHWm.js";
import "./call-CgI9dWX_.js";
import "./pairing-token-CX2Wp2hv.js";
import "./send-kpLZ2hK0.js";
import "./pi-model-discovery-CTCgp3q5.js";
import "./ir-BRRnQtb8.js";
import "./render-BtbV-d6W.js";
import "./target-errors-Cvab3-rp.js";
import "./with-timeout-CC7lE92T.js";
import "./diagnostic-DmSUJIow.js";
import "./exec-approvals-allowlist-BdqNBOHn.js";
import "./exec-safe-bin-runtime-policy-BUUrUO0e.js";
import "./exec-approvals-CtPtMETL.js";
import "./nodes-screen-CAAVcH0f.js";
import "./restart-D6lv6EtO.js";
import "./system-run-command-DEEUrGEM.js";
import "./runtime-web-tools-COhGhkGe.js";
import "./runtime-Dvyx7Nyj.js";
import "./runtime-lifecycle-CSyGXooh.js";
import "./stagger-BLMcBL-k.js";
import "./channel-selection-B3NKvvmZ.js";
import "./plugin-auto-enable-YBBoPCdB.js";
import "./send-WBsInnkI.js";
import "./outbound-attachment-lgsteZ4s.js";
import "./fetch-DiuvaxZO.js";
import "./delivery-queue-DMFHX2oW.js";
import "./send-DFw0K2tJ.js";
import "./pairing-store-CFgeER6S.js";
import "./session-cost-usage-Bpi7fAgg.js";
import "./read-only-account-inspect-BW0kr6cs.js";
import "./sqlite-BUuwh0LS.js";
import "./channel-activity-byfO6eY7.js";
import "./tables-Dzaj6GPL.js";
import "./fetch-qgnlf_QY.js";
import "./timeouts-CLdZkqxH.js";
import "./skill-commands-DIXmMfPH.js";
import "./workspace-dirs-BGju4c4h.js";
import "./command-secret-targets-Bxbg4lFU.js";
import "./connection-auth-DfBIwHtI.js";
import "./onboard-helpers-DmmDpaQj.js";
import "./prompt-style-CMeyh_JZ.js";
import "./pairing-labels-k29uOdWq.js";
import "./memory-cli-8N6Slj5Z.js";
import "./manager-C52Unw2o.js";
import "./links-AwxCZE_q.js";
import "./cli-utils-D7ymHQUA.js";
import "./help-format-CGSJYKUj.js";
import "./progress-CNSxaKXg.js";
//#region src/plugins/cli.ts
const log = createSubsystemLogger("plugins");
function registerPluginCliCommands(program, cfg) {
	const config = cfg ?? loadConfig();
	const workspaceDir = resolveAgentWorkspaceDir(config, resolveDefaultAgentId(config));
	const logger = {
		info: (msg) => log.info(msg),
		warn: (msg) => log.warn(msg),
		error: (msg) => log.error(msg),
		debug: (msg) => log.debug(msg)
	};
	const registry = loadArenPlugins({
		config,
		workspaceDir,
		logger
	});
	const existingCommands = new Set(program.commands.map((cmd) => cmd.name()));
	for (const entry of registry.cliRegistrars) {
		if (entry.commands.length > 0) {
			const overlaps = entry.commands.filter((command) => existingCommands.has(command));
			if (overlaps.length > 0) {
				log.debug(`plugin CLI register skipped (${entry.pluginId}): command already registered (${overlaps.join(", ")})`);
				continue;
			}
		}
		try {
			const result = entry.register({
				program,
				config,
				workspaceDir,
				logger
			});
			if (result && typeof result.then === "function") result.catch((err) => {
				log.warn(`plugin CLI register failed (${entry.pluginId}): ${String(err)}`);
			});
			for (const command of entry.commands) existingCommands.add(command);
		} catch (err) {
			log.warn(`plugin CLI register failed (${entry.pluginId}): ${String(err)}`);
		}
	}
}
//#endregion
export { registerPluginCliCommands };
