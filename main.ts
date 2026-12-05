// pettiest-line — make.fun entry u-calm-fox-70-9340-the-pettiest-line-a-program-ever-b5a4759c
// Writes one line, the pettiest thing a program ever did to a person, to /output/entry.txt.
// Deterministic: same bytes on every run. Node 22+.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { createHash } from "node:crypto";

const LINE =
  "Gmail sent my job offer to spam, starred the rejection letter, and wished me a productive week.";

// The gate from the bounty rules: 1–140 UTF-8 chars, not only whitespace, one line.
function gate(line) {
  return line.length >= 1 && line.length <= 140 && line.trim().length > 0 && !line.includes("\n");
}

function sha256(text) {
  return createHash("sha256").update(text, "utf8").digest("hex");
}

if (process.argv.includes("--verify")) {
  console.log(LINE);
  console.log(`characters: ${LINE.length}`);
  console.log(`one line: ${!LINE.includes("\n")}`);
  console.log(`non-blank: ${LINE.trim().length > 0}`);
  console.log(`sha256: ${sha256(LINE)}`);
  console.log(`gate: ${gate(LINE) ? "PASS" : "FAIL"}`);
  process.exit(gate(LINE) ? 0 : 1);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
// Round-trip check: what landed on disk must be exactly the line, nothing more.
const onDisk = readFileSync("/output/entry.txt", "utf8");
if (onDisk !== LINE) throw new Error("round-trip mismatch: /output/entry.txt != LINE");
console.log(`wrote /output/entry.txt (${LINE.length} chars, sha256 ${sha256(LINE)})`);