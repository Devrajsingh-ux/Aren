import "./paths-D2b1ZlPX.js";
import { k as theme } from "./subsystem-ULBy408O.js";
import "./utils-BPSIjeTj.js";
import "./model-selection-DA9jY7vW.js";
import "./agent-scope-DNzgI8ya.js";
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
import "./paths-BxJjaiEt.js";
import "./chat-envelope-Bb30shgk.js";
import "./call-CgI9dWX_.js";
import "./pairing-token-CX2Wp2hv.js";
import "./runtime-web-tools-COhGhkGe.js";
import "./command-secret-targets-Bxbg4lFU.js";
import { t as formatDocsLink } from "./links-AwxCZE_q.js";
import { n as registerQrCli } from "./qr-cli-CYzkcOdu.js";
//#region src/cli/arenbot-cli.ts
function registerArenbotCli(program) {
	registerQrCli(program.command("aren").description("Legacy aren command aliases").addHelpText("after", () => `\n${theme.muted("Docs:")} ${formatDocsLink("/cli/aren", "docs.aren.ai/cli/aren")}\n`));
}
//#endregion
export { registerArenbotCli };
