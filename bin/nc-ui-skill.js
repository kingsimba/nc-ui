#!/usr/bin/env node
import { cpSync, existsSync, lstatSync, mkdirSync, rmSync, symlinkSync, unlinkSync } from "node:fs";
import { homedir } from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const skillName = "nc-ui-guidance";
const sourceDir = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  "..",
  "skills",
  skillName,
);
const targetDir = path.join(homedir(), ".agents", "skills", skillName);

function printUsage() {
  console.log(`Usage: nc-ui-skill <install|uninstall> [options]

Commands:
  install [--link|--copy]   Install ${skillName} into ~/.agents/skills (default: copy)
  uninstall                 Remove ~/.agents/skills/${skillName}

Options:
  --link   Symlink to this package checkout (changes apply immediately)
  --copy   Copy the skill files (default; use for published packages)`);
}

function parseArgs(argv) {
  const args = [...argv];
  // Allow `pnpx @kingsimba/nc-ui skill install` as well as `nc-ui-skill install`.
  if (args[0] === "skill") args.shift();
  return { command: args[0], options: new Set(args.slice(1)) };
}

function removeExisting(target) {
  let stats;
  try {
    stats = lstatSync(target);
  } catch {
    return false;
  }
  if (stats.isSymbolicLink() || stats.isFile()) unlinkSync(target);
  else rmSync(target, { recursive: true, force: true });
  return true;
}

function install({ link }) {
  if (!existsSync(path.join(sourceDir, "SKILL.md"))) {
    console.error(`Skill source not found: ${sourceDir}`);
    process.exitCode = 1;
    return;
  }
  mkdirSync(path.dirname(targetDir), { recursive: true });
  const hadExisting = removeExisting(targetDir);
  if (link) symlinkSync(sourceDir, targetDir, process.platform === "win32" ? "junction" : "dir");
  else cpSync(sourceDir, targetDir, { recursive: true });
  console.log(
    `${hadExisting ? "Updated" : "Installed"} ${skillName} -> ${targetDir} (${link ? "symlink" : "copy"})`,
  );
  console.log(`Source: ${sourceDir}`);
}

function uninstall() {
  if (!removeExisting(targetDir)) {
    console.log(`${skillName} is not installed at ${targetDir}`);
    return;
  }
  console.log(`Removed ${targetDir}`);
}

const { command, options } = parseArgs(process.argv.slice(2));
if (command === "install") {
  if (options.has("--link") && options.has("--copy")) {
    console.error("Choose either --link or --copy, not both.");
    process.exitCode = 1;
  } else {
    install({ link: options.has("--link") });
  }
} else if (command === "uninstall") {
  uninstall();
} else if (command === "-h" || command === "--help") {
  printUsage();
} else {
  if (command) console.error(`Unknown command: ${command}\n`);
  printUsage();
  if (command) process.exitCode = 1;
}
