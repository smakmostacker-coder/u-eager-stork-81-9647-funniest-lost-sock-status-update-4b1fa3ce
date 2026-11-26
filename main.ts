import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// A lost sock's status update: drafted as the office coffee machine's filter.
const LINE =
  "Somehow I'm the new filter in the office coffee machine. HR calls it 'initiative.' I call it a cry for help.";

if (LINE.length === 0 || LINE.trim().length === 0) throw new Error("entry is empty");
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry must be a single line");
}
if (LINE.length > 120) {
  throw new Error(`entry is ${LINE.length} characters, over the 120 limit`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
