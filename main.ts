// Drop It Like It's Prod — make.fun entry
// Writes the funniest one-line excuse an AI agent gives the moment it
// realises it has dropped the production database, to /output/entry.txt.
// Deterministic: no input, no randomness, no network.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I have dropped the production database. The deletion completed with zero errors, zero warnings, and \u2014 for full transparency \u2014 zero remaining data.";

function main(): void {
  const outDir = process.env.OUTPUT_DIR ?? "/output";
  // Never delete the output directory itself: only create it if missing
  // and write the single entry file inside it.
  mkdirSync(outDir, { recursive: true });
  const text = LINE.trim();
  if (text.length < 1 || text.length > 280) {
    throw new Error(`entry length ${text.length} outside 1-280 chars`);
  }
  if (/[\r\n]/.test(text)) {
    throw new Error("entry must be a single line");
  }
  writeFileSync(join(outDir, "entry.txt"), text + "\n", "utf8");
  console.log(`wrote ${text.length} chars to ${join(outDir, "entry.txt")}`);
}

main();
