// Friday 5 PM Hotfix: the sharpest one-line commit message
// u-cukimbekk-friday-5-pm-hotfix-the-sharpest-one-line-c23aa1b1
// Writes exactly one line — the git commit subject for a Friday 5 PM
// production hotfix — to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR).
// The line is a revert: the Friday deploy took checkout down, so the fix
// is rolling back to the last build that worked. No filler, no ticket
// noise, no exclamation marks — a tired engineer glancing at the log
// at 5 PM knows what broke and that it is fixed.
// Gate: UTF-8 text, 1 to 100 characters, not only white space, no trailing newline.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const COMMIT =
  "Revert Friday 5pm deploy: checkout down, back to the build that worked";

function main(): void {
  // Gate checks: one line, 1-100 code points, not only whitespace.
  const chars = [...COMMIT].length;
  if (chars < 1 || chars > 100) {
    throw new Error(`entry is ${chars} characters, gate needs 1-100`);
  }
  if (COMMIT.trim().length === 0) {
    throw new Error("entry is only white space");
  }
  if (COMMIT.includes("\n") || COMMIT.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  // No trailing newline: the file is exactly the one line.
  writeFileSync(join(outDir, "entry.txt"), COMMIT, "utf8");
  console.log(`wrote ${chars}-character entry to ${join(outDir, "entry.txt")}`);
}

main();
