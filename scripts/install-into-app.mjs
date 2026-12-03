#!/usr/bin/env node
/**
 * Install sidestack into an app repo: *-s skills, rules, harness/LOCAL.md,
 * and (if missing) `.github/workflows/verify.yml` from the app template.
 *
 * Usage: node scripts/install-into-app.mjs <app-root> [--force-local] [--force-verify]
 */
import { cp, mkdir, access, readdir, stat } from "node:fs/promises";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const kitRoot = join(fileURLToPath(import.meta.url), "..", "..");
const args = process.argv.slice(2).filter((a) => a !== "--");
const forceLocal = args.includes("--force-local");
const forceVerify = args.includes("--force-verify");
const appArg = args.find((a) => !a.startsWith("--"));

function usage() {
  console.error(
    "Usage: node scripts/install-into-app.mjs <app-root> [--force-local] [--force-verify]",
  );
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

async function mergeRuleFiles(srcRules, destRules) {
  await mkdir(destRules, { recursive: true });
  const entries = await readdir(srcRules, { withFileTypes: true });
  let n = 0;
  for (const e of entries) {
    if (!e.isFile() || !e.name.endsWith(".mdc")) continue;
    await cp(join(srcRules, e.name), join(destRules, e.name), { force: true });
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
    join(appRoot, ".cursor", "skills"),
  );
  const ruleCount = await mergeRuleFiles(
    join(kitRoot, "rules"),
    join(appRoot, ".cursor", "rules"),
  );

  const destLocal = join(appRoot, "harness", "LOCAL.md");
  const hasLocal = await access(destLocal).then(
    () => true,
    () => false,
  );
  let localNote = "unchanged (already exists)";
  if (!hasLocal || forceLocal) {
    await mkdir(join(appRoot, "harness"), { recursive: true });
    await cp(join(kitRoot, "docs", "LOCAL.example.md"), destLocal, { force: true });
    localNote =
      forceLocal && hasLocal
        ? "overwritten from LOCAL.example.md"
        : "created from LOCAL.example.md";
  }

  const destVerify = join(appRoot, ".github", "workflows", "verify.yml");
  const hasVerify = await access(destVerify).then(
    () => true,
    () => false,
  );
  let verifyNote = "unchanged (already exists)";
  if (!hasVerify || forceVerify) {
    await mkdir(join(appRoot, ".github", "workflows"), { recursive: true });
    await cp(join(kitRoot, "templates", "github", "verify-app.yml"), destVerify, {
      force: true,
    });
    verifyNote =
      forceVerify && hasVerify
        ? "overwritten from templates/github/verify-app.yml"
        : "created from templates/github/verify-app.yml";
  }

  console.log(`sidestack → ${appRoot}`);
  console.log(`  .cursor/skills/  (${skillCount} skill dirs)`);
  console.log(`  .cursor/rules/   (${ruleCount} rules)`);
  console.log(`  harness/LOCAL.md   ${localNote}`);
  console.log(`  .github/workflows/verify.yml   ${verifyNote}`);
  console.log(
    "Next: edit harness/LOCAL.md (ship toolchain + Proof pins), run /setup-s once, then /oneshot-s.",
  );
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
