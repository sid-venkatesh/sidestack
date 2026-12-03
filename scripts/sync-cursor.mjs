#!/usr/bin/env node
/**
 * Copy canonical kit → Cursor runtime paths (like pstack harness trees).
 * Source: skills/, rules/ · Output: .cursor/skills/, .cursor/rules/
 */
import { cp, rm, mkdir, readdir, readFile } from "node:fs/promises";
import { join, relative } from "node:path";
import { createHash } from "node:crypto";
import { fileURLToPath } from "node:url";

const root = join(fileURLToPath(import.meta.url), "..", "..");
const check = process.argv.includes("--check");

async function listFiles(dir, base = dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  const files = [];
  for (const e of entries) {
    const p = join(dir, e.name);
    if (e.isDirectory()) files.push(...(await listFiles(p, base)));
    else files.push(relative(base, p).replace(/\\/g, "/"));
  }
  return files;
}

function hash(buf) {
  return createHash("sha256").update(buf).digest("hex");
}

async function copyTree(src, dest) {
  await rm(dest, { recursive: true, force: true });
  await mkdir(dest, { recursive: true });
  await cp(src, dest, { recursive: true });
}

async function compareDir(srcDir, destDir) {
  const srcFiles = await listFiles(srcDir);
  const destFiles = await listFiles(destDir);
  const srcSet = new Set(srcFiles);
  const destSet = new Set(destFiles);
  const missing = srcFiles.filter((f) => !destSet.has(f));
  const extra = destFiles.filter((f) => !srcSet.has(f));
  const changed = [];
  for (const f of srcFiles) {
    if (!destSet.has(f)) continue;
    const a = await readFile(join(srcDir, f));
    const b = await readFile(join(destDir, f));
    if (hash(a) !== hash(b)) changed.push(f);
  }
  return { missing, extra, changed };
}

async function main() {
  const skillsSrc = join(root, "skills");
  const skillsDest = join(root, ".cursor", "skills");
  const rulesSrc = join(root, "rules");
  const rulesDest = join(root, ".cursor", "rules");

  if (check) {
    const skillsCmp = await compareDir(skillsSrc, skillsDest);
    const rulesCmp = await compareDir(rulesSrc, rulesDest);
    const bad =
      skillsCmp.missing.length ||
      skillsCmp.extra.length ||
      skillsCmp.changed.length ||
      rulesCmp.missing.length ||
      rulesCmp.extra.length ||
      rulesCmp.changed.length;
    if (bad) {
      console.error("sync-cursor --check failed:");
      if (skillsCmp.missing.length)
        console.error("  missing in .cursor/skills:", skillsCmp.missing.join(", "));
      if (skillsCmp.extra.length)
        console.error("  extra in .cursor/skills:", skillsCmp.extra.join(", "));
      if (skillsCmp.changed.length)
        console.error("  skills changed:", skillsCmp.changed.join(", "));
      if (rulesCmp.missing.length)
        console.error("  missing in .cursor/rules:", rulesCmp.missing.join(", "));
      if (rulesCmp.extra.length)
        console.error("  extra in .cursor/rules:", rulesCmp.extra.join(", "));
      if (rulesCmp.changed.length)
        console.error("  rules changed:", rulesCmp.changed.join(", "));
      console.error("Run: npm run sync:cursor");
      process.exit(1);
    }
    console.log("sync-cursor: OK");
    return;
  }

  await copyTree(skillsSrc, skillsDest);
  await copyTree(rulesSrc, rulesDest);
  console.log("sync-cursor: copied skills/ → .cursor/skills/, rules/ → .cursor/rules/");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
