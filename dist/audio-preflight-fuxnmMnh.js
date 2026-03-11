import "./paths-UL70BpFB.js";
import "./paths-Bd8aMx0q.js";
import { d as logVerbose, m as shouldLogVerbose } from "./subsystem-B3yElbnr.js";
import "./workspace-C7aincBx.js";
import "./logger-BYsQ9cCn.js";
import "./model-selection-KIb7CtDt.js";
import "./github-copilot-token-BYRgd7DV.js";
import "./boolean-C7Ct_klp.js";
import "./env-DFZDlWWv.js";
import "./frontmatter-CGe187l2.js";
import "./image-B9d_lex1.js";
import { i as normalizeMediaAttachments, o as resolveMediaAttachmentLocalRoots, t as runAudioTranscription, v as isAudioAttachment } from "./audio-transcription-runner-DpIZKGV5.js";
import "./fetch-BjMCJx9G.js";
import "./fetch-guard-Cz0AUkKz.js";
import "./api-key-rotation-CvHcgchU.js";
import "./proxy-fetch-CiKy858m.js";
//#region src/media-understanding/audio-preflight.ts
/**
* Transcribes the first audio attachment BEFORE mention checking.
* This allows voice notes to be processed in group chats with requireMention: true.
* Returns the transcript or undefined if transcription fails or no audio is found.
*/
async function transcribeFirstAudio(params) {
	const { ctx, cfg } = params;
	const audioConfig = cfg.tools?.media?.audio;
	if (!audioConfig || audioConfig.enabled === false) return;
	const attachments = normalizeMediaAttachments(ctx);
	if (!attachments || attachments.length === 0) return;
	const firstAudio = attachments.find((att) => att && isAudioAttachment(att) && !att.alreadyTranscribed);
	if (!firstAudio) return;
	if (shouldLogVerbose()) logVerbose(`audio-preflight: transcribing attachment ${firstAudio.index} for mention check`);
	try {
		const { transcript } = await runAudioTranscription({
			ctx,
			cfg,
			attachments,
			agentDir: params.agentDir,
			providers: params.providers,
			activeModel: params.activeModel,
			localPathRoots: resolveMediaAttachmentLocalRoots({
				cfg,
				ctx
			})
		});
		if (!transcript) return;
		firstAudio.alreadyTranscribed = true;
		if (shouldLogVerbose()) logVerbose(`audio-preflight: transcribed ${transcript.length} chars from attachment ${firstAudio.index}`);
		return transcript;
	} catch (err) {
		if (shouldLogVerbose()) logVerbose(`audio-preflight: transcription failed: ${String(err)}`);
		return;
	}
}
//#endregion
export { transcribeFirstAudio };
