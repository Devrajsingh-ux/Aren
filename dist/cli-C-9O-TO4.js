import { t as createSubsystemLogger } from "./subsystem-CdEiPydk.js";
import "./paths-AN4fxE2v.js";
import "./boolean-BHdNsbzF.js";
import { Po as loadConfig } from "./auth-profiles-Cmb2hfx9.js";
import { d as resolveAgentWorkspaceDir, f as resolveDefaultAgentId } from "./agent-scope-1MH9tZqP.js";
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
import "./send-MsSpUL5l.js";
import "./send-B_RhZT9I.js";
import { c as loadArenPlugins } from "./compact-Uy_zPBZS.js";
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
import "./audio-transcription-runner-BYNLhZbS.js";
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
