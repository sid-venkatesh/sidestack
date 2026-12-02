#!/usr/bin/env node
/**
 * Install sidestack into an app repo: *-s skills, sidestack.mdc, harness/LOCAL.md.
 * Use when you are not installing the Cursor plugin, or to seed harness/LOCAL.md after plugin install.
 *
 * Usage: node scripts/install-into-app.mjs <app-root> [--force-local]
 */
import { cp, mkdir, access, readdir, stat } from "node:fs/promises";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const kitRoot = join(fileURLToPath(import.meta.url), "..", "..");
const args = process.argv.slice(2).filter((a) => a !== "--");
const forceLocal = args.includes("--force-local");
const appArg = args.find((a) => !a.startsWith("--"));

function usage() {
  console.error("Usage: node scripts/install-into-app.mjs <app-root> [--force-local]");
  process.exit(1);
}

async function isDir(p) {
  try {
    return (await stat(p)).isDirectory();
  } catch {
    return false;
  }
}

async function mergeSkillDirs(srcSkills, destSkills) {
  await mkdir(destSkills, { recursive: true });
  const entries = await readdir(srcSkills, { withFileTypes: true });
  let n = 0;
  for (const e of entries) {
    if (!e.isDirectory()) continue;
    await cp(join(srcSkills, e.name), join(destSkills, e.name), {
      recursive: true,
      force: true,
    });
    n++;
  }
  return n;
}

async function main() {
  if (!appArg) usage();

  const appRoot = resolve(appArg);
  if (!(await isDir(appRoot))) {
    console.error(`Not a directory: ${appRoot}`);
    process.exit(1);
  }

  const skillCount = await mergeSkillDirs(
    join(kitRoot, "skills"),
    join(appRoot, ".cursor", "skills")
  );

  const destRulesDir = join(appRoot, ".cursor", "rules");
  await mkdir(destRulesDir, { recursive: true });
  await cp(join(kitRoot, "rules", "sidestack.mdc"), join(destRulesDir, "sidestack.mdc"), {
    force: true,
  });

  const destLocal = join(appRoot, "harness", "LOCAL.md");
  const hasLocal = await access(destLocal).then(() => true, () => false);
  let localNote = "unchanged (already exists)";
  if (!hasLocal || forceLocal) {
    await mkdir(join(appRoot, "harness"), { recursive: true });
    await cp(join(kitRoot, "docs", "LOCAL.example.md"), destLocal, { force: true });
    localNote =
      forceLocal && hasLocal
        ? "overwritten from LOCAL.example.md"
        : "created from LOCAL.example.md";
  }

  console.log(`sidestack → ${appRoot}`);
  console.log(`  .cursor/skills/  (${skillCount} skill dirs)`);
  console.log(`  .cursor/rules/sidestack.mdc`);
  console.log(`  harness/LOCAL.md   ${localNote}`);
  console.log("Next: edit harness/LOCAL.md (ship toolchain), run /setup-s once, then /oneshot-s.");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});