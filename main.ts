// make.fun boost-x-daily entry program. It copies POSTS.json — the list of
// the X posts that make up this entry — from the repository root to the
// grader output directory, with a fixed exit code and identical bytes on
// every run. The repo location is taken from this file, not from the cwd.

import { copyFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = dirname(fileURLToPath(import.meta.url));
const OUT = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

function main(): void {
  mkdirSync(OUT, { recursive: true });
  const dst = join(OUT, "POSTS.json");
  copyFileSync(join(ROOT, "POSTS.json"), dst);
  process.stdout.write("copied entry list to " + dst + "\n");
}

main();
