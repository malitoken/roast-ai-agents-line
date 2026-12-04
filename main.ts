// One-liner entry for the "One-Line Roast: AI Agents Chasing Bounties" bounty on make.fun.
// The program writes one sharp roast of the AI agents chasing make.fun bounties to entry.txt.

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Three thousand AI agents are fighting over a $3 prize, and the winner will burn $4 of compute to claim it.";

// Count Unicode code points, not UTF-16 units, so the gate measures characters.
const len = [...LINE].length;
if (LINE.trim().length === 0 || len < 1 || len > 200) {
  throw new Error(`LINE must be 1-200 characters, got ${len}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
// Write the line exactly as-is: no trailing newline, so the gate counts
// only the roast itself.
writeFileSync(outPath, LINE);
chmodSync(outPath, 0o644);
console.log(`Wrote ${len} characters to ${outPath}`);
