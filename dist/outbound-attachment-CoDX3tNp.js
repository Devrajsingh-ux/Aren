import { Ai as saveMediaBuffer } from "./model-selection-KIb7CtDt.js";
import { a as loadWebMedia } from "./ir-Df6CM-_7.js";
import { t as buildOutboundMediaLoadOptions } from "./load-options-C-AlrR3n.js";
//#region src/media/outbound-attachment.ts
async function resolveOutboundAttachmentFromUrl(mediaUrl, maxBytes, options) {
	const media = await loadWebMedia(mediaUrl, buildOutboundMediaLoadOptions({
		maxBytes,
		mediaLocalRoots: options?.localRoots
	}));
	const saved = await saveMediaBuffer(media.buffer, media.contentType ?? void 0, "outbound", maxBytes);
	return {
		path: saved.path,
		contentType: saved.contentType
	};
}
//#endregion
export { resolveOutboundAttachmentFromUrl as t };
