import type { Command } from "commander";
import { formatDocsLink } from "../terminal/links.ts";
import { theme } from "../terminal/theme.ts";
import { registerQrCli } from "./qr-cli.ts";

export function registerArenbotCli(program: Command) {
  const aren = program
    .command("aren")
    .description("Legacy aren command aliases")
    .addHelpText(
      "after",
      () =>
        `\n${theme.muted("Docs:")} ${formatDocsLink("/cli/aren", "docs.aren.ai/cli/aren")}\n`,
    );
  registerQrCli(aren);
}
