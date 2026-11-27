import { copyFileSync, existsSync, mkdirSync, renameSync, statSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const src = join(import.meta.dirname, "entry.png");

if (!existsSync(src) || statSync(src).size === 0) {
  throw new Error("entry.png is missing or empty");
}
mkdirSync(outDir, { recursive: true });
// Copy to a temp file first and rename into place, so a failed run never
// leaves a half-written entry.png behind.
const tmp = join(outDir, ".entry.png.tmp");
copyFileSync(src, tmp);
if (statSync(tmp).size !== statSync(src).size) {
  throw new Error("entry.png copy size mismatch");
}
renameSync(tmp, join(outDir, "entry.png"));
