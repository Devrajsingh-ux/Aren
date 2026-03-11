#!/usr/bin/env node
// Cross-platform replacement for bundle-a2ui.sh
import { createHash } from "node:crypto";
import { promises as fs } from "node:fs";
import { existsSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { execFileSync } from "node:child_process";

const here = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(here, "..");
const HASH_FILE = path.join(ROOT_DIR, "src", "canvas-host", "a2ui", ".bundle.hash");
const OUTPUT_FILE = path.join(ROOT_DIR, "src", "canvas-host", "a2ui", "a2ui.bundle.js");
const A2UI_RENDERER_DIR = path.join(ROOT_DIR, "vendor", "a2ui", "renderers", "lit");
const A2UI_APP_DIR = path.join(ROOT_DIR, "apps", "shared", "ArenKit", "Tools", "CanvasA2UI");

// Docker builds exclude vendor/apps via .dockerignore.
if (!existsSync(A2UI_RENDERER_DIR) || !existsSync(A2UI_APP_DIR)) {
  if (existsSync(OUTPUT_FILE)) {
    console.log("A2UI sources missing; keeping prebuilt bundle.");
    process.exit(0);
  }
  console.error(`A2UI sources missing and no prebuilt bundle found at: ${OUTPUT_FILE}`);
  process.exit(1);
}

const INPUT_PATHS = [
  path.join(ROOT_DIR, "package.json"),
  path.join(ROOT_DIR, "pnpm-lock.yaml"),
  A2UI_RENDERER_DIR,
  A2UI_APP_DIR,
];

async function walk(entryPath, files) {
  const st = await fs.stat(entryPath);
  if (st.isDirectory()) {
    const entries = await fs.readdir(entryPath);
    for (const entry of entries) {
      await walk(path.join(entryPath, entry), files);
    }
    return;
  }
  files.push(entryPath);
}

async function computeHash() {
  const files = [];
  for (const input of INPUT_PATHS) {
    await walk(input, files);
  }

  const normalize = (p) => p.split(path.sep).join("/");
  files.sort((a, b) => normalize(a).localeCompare(normalize(b)));

  const hash = createHash("sha256");
  for (const filePath of files) {
    const rel = normalize(path.relative(ROOT_DIR, filePath));
    hash.update(rel);
    hash.update("\0");
    hash.update(await fs.readFile(filePath));
    hash.update("\0");
  }
  return hash.digest("hex");
}

const currentHash = await computeHash();

if (existsSync(HASH_FILE) && existsSync(OUTPUT_FILE)) {
  const previousHash = (await fs.readFile(HASH_FILE, "utf8")).trim();
  if (previousHash === currentHash) {
    console.log("A2UI bundle up to date; skipping.");
    process.exit(0);
  }
}

// Compile the lit renderer TypeScript
execFileSync(
  process.execPath,
  [path.join(ROOT_DIR, "node_modules", ".bin", "tsc"), "-p", path.join(A2UI_RENDERER_DIR, "tsconfig.json")],
  { stdio: "inherit" },
);

// Bundle with rolldown
const rolldownBin = path.join(ROOT_DIR, "node_modules", ".bin", "rolldown");
if (existsSync(rolldownBin)) {
  execFileSync(process.execPath, [rolldownBin, "-c", path.join(A2UI_APP_DIR, "rolldown.config.mjs")], {
    stdio: "inherit",
  });
} else {
  execFileSync("pnpm", ["dlx", "rolldown", "-c", path.join(A2UI_APP_DIR, "rolldown.config.mjs")], {
    stdio: "inherit",
    shell: true,
  });
}

await fs.writeFile(HASH_FILE, currentHash, "utf8");
