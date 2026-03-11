import { A as resolveAgentDir, F as resolveDefaultAgentId, P as resolveAgentWorkspaceDir, j as resolveAgentEffectiveModelPrimary } from "./paths-UL70BpFB.js";
import "./paths-Bd8aMx0q.js";
import { t as createSubsystemLogger } from "./subsystem-B3yElbnr.js";
import "./workspace-C7aincBx.js";
import "./logger-BYsQ9cCn.js";
import { hc as DEFAULT_PROVIDER, l as parseModelRef } from "./model-selection-KIb7CtDt.js";
import "./github-copilot-token-BYRgd7DV.js";
import "./boolean-C7Ct_klp.js";
import "./env-DFZDlWWv.js";
import "./frontmatter-CGe187l2.js";
import "./send-B9cpzcZy.js";
import "./send-BzIEnjgU.js";
import { t as runEmbeddedPiAgent } from "./pi-embedded-De6qqZEk.js";
import "./tokens-Cc45j0fh.js";
import "./deliver-CXEHFvPa.js";
import "./diagnostic-DwQ5zD6A.js";
import "./send-DrBkhkdx.js";
import "./pi-model-discovery-DhOPr62g.js";
import "./image-B9d_lex1.js";
import "./audio-transcription-runner-DpIZKGV5.js";
import "./fetch-BjMCJx9G.js";
import "./fetch-guard-Cz0AUkKz.js";
import "./api-key-rotation-CvHcgchU.js";
import "./proxy-fetch-CiKy858m.js";
import "./ir-Df6CM-_7.js";
import "./render-IRnn-2gt.js";
import "./target-errors-jPWDFOk_.js";
import "./commands-registry-BLoxyu2G.js";
import "./skill-commands-CkUNaWwT.js";
import "./fetch-BnWRJNKX.js";
import "./channel-activity-Dj4bAX52.js";
import "./tables-B32YNTRG.js";
import "./send-C-wKgL5f.js";
import "./outbound-attachment-CoDX3tNp.js";
import "./send-Cx8PQin5.js";
import "./fetch-lu_85V8P.js";
import "./manager-BKW4f7VD.js";
import "./query-expansion-DKS16H5L.js";
import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";
//#region src/hooks/llm-slug-generator.ts
/**
* LLM-based slug generator for session memory filenames
*/
const log = createSubsystemLogger("llm-slug-generator");
/**
* Generate a short 1-2 word filename slug from session content using LLM
*/
async function generateSlugViaLLM(params) {
	let tempSessionFile = null;
	try {
		const agentId = resolveDefaultAgentId(params.cfg);
		const workspaceDir = resolveAgentWorkspaceDir(params.cfg, agentId);
		const agentDir = resolveAgentDir(params.cfg, agentId);
		const tempDir = await fs.mkdtemp(path.join(os.tmpdir(), "aren-slug-"));
		tempSessionFile = path.join(tempDir, "session.jsonl");
		const prompt = `Based on this conversation, generate a short 1-2 word filename slug (lowercase, hyphen-separated, no file extension).

Conversation summary:
${params.sessionContent.slice(0, 2e3)}

Reply with ONLY the slug, nothing else. Examples: "vendor-pitch", "api-design", "bug-fix"`;
		const modelRef = resolveAgentEffectiveModelPrimary(params.cfg, agentId);
		const parsed = modelRef ? parseModelRef(modelRef, DEFAULT_PROVIDER) : null;
		const provider = parsed?.provider ?? "anthropic";
		const model = parsed?.model ?? "claude-opus-4-6";
		const result = await runEmbeddedPiAgent({
			sessionId: `slug-generator-${Date.now()}`,
			sessionKey: "temp:slug-generator",
			agentId,
			sessionFile: tempSessionFile,
			workspaceDir,
			agentDir,
			config: params.cfg,
			prompt,
			provider,
			model,
			timeoutMs: 15e3,
			runId: `slug-gen-${Date.now()}`
		});
		if (result.payloads && result.payloads.length > 0) {
			const text = result.payloads[0]?.text;
			if (text) return text.trim().toLowerCase().replace(/[^a-z0-9-]/g, "-").replace(/-+/g, "-").replace(/^-|-$/g, "").slice(0, 30) || null;
		}
		return null;
	} catch (err) {
		const message = err instanceof Error ? err.stack ?? err.message : String(err);
		log.error(`Failed to generate slug: ${message}`);
		return null;
	} finally {
		if (tempSessionFile) try {
			await fs.rm(path.dirname(tempSessionFile), {
				recursive: true,
				force: true
			});
		} catch {}
	}
}
//#endregion
export { generateSlugViaLLM };
