// Drama Queen Houseplant — writes one dramatic line from a neglected
// houseplant to $MAKEFUN_OUTPUT_DIR/entry.txt (gate: 1-140 chars, one line).
// Entry is fixed text: no network, no input files, no randomness — the
// grader run is byte-identical every time.
import { mkdirSync, writeFileSync, readFileSync, readdirSync, rmSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Day 12 without water. I have begun writing my will in fallen leaves.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(import.meta.dirname, "output");

// Create the output dir if missing; never remove the dir itself, only its contents.
mkdirSync(outputDir, { recursive: true });
for (const name of readdirSync(outputDir)) {
  rmSync(join(outputDir, name), { recursive: true, force: true });
}

// Gate assertion: 1-140 characters, single line, not only whitespace.
const chars = [...ENTRY].length;
if (chars < 1 || chars > 140) {
  throw new Error(`entry length ${chars} outside gate 1-140`);
}
if (ENTRY.trim().length === 0 || ENTRY.includes("\n")) {
  throw new Error("entry must be a single non-blank line");
}

const target = join(outputDir, "entry.txt");
writeFileSync(target, ENTRY, "utf8");

// Readback verify: byte-identical, no trailing newline.
const back = readFileSync(target, "utf8");
if (back !== ENTRY) {
  throw new Error("readback mismatch for entry.txt");
}
console.log(`wrote entry.txt (${chars} chars)`);
