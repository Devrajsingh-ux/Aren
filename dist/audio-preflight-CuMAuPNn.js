import "./paths-J5-dvhWh.js";
import "./paths-B_RXWqgO.js";
import { d as logVerbose, m as shouldLogVerbose } from "./subsystem-BE5d256z.js";
import "./workspace-DwaDIQ0L.js";
import "./logger-DZ0aMM39.js";
import "./model-selection-D1EBjbfn.js";
import "./github-copilot-token-CSFKJKqi.js";
import "./boolean-C7Ct_klp.js";
import "./env-C7oi1z9k.js";
import "./frontmatter-DyogY8hT.js";
import "./image-BdaftIdP.js";
import { i as normalizeMediaAttachments, o as resolveMediaAttachmentLocalRoots, t as runAudioTranscription, v as isAudioAttachment } from "./audio-transcription-runner-2Ni3FMJh.js";
import "./fetch-C1elqKPQ.js";
import "./fetch-guard-CAW2cauz.js";
import "./api-key-rotation-DP1NAG3p.js";
import "./proxy-fetch-D351U0h4.js";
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
