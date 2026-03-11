import { k as theme } from "./subsystem-CdEiPydk.js";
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
import "./runtime-web-tools-CCT9zgIM.js";
import "./command-secret-targets-ZiJ0ZuoV.js";
import { t as formatDocsLink } from "./links-DlCjK3My.js";
import { n as registerQrCli } from "./qr-cli-CiHohPyx.js";
//#region src/cli/arenbot-cli.ts
function registerArenbotCli(program) {
	registerQrCli(program.command("aren").description("Legacy aren command aliases").addHelpText("after", () => `\n${theme.muted("Docs:")} ${formatDocsLink("/cli/aren", "docs.aren.ai/cli/aren")}\n`));
}
//#endregion
export { registerArenbotCli };
