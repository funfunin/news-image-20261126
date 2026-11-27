import { copyFileSync, mkdirSync, existsSync, statSync, renameSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const src = join(import.meta.dirname, "entry.png");
if (!existsSync(src) || statSync(src).size === 0) {
  throw new Error("entry.png is missing or empty");
}
const dest = join(outDir, "entry.png");
const tmp = dest + ".tmp";
copyFileSync(src, tmp);
if (statSync(tmp).size !== statSync(src).size) {
  throw new Error("copied entry.png size does not match source");
}
renameSync(tmp, dest);
