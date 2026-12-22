// SPDX-License-Identifier: MIT
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

// The excuse: one specific, socially witnessed moment rather than a
// generic claim about comfort or working from home.
const line =
  "I told the delivery guy at 7:15 p.m. I was 'just about to shower,' " +
  "in the same duck pajamas he saw at noon — he nodded like we were " +
  "both protecting a secret neither of us chose.";

// Bounty gate: exactly one non-empty line, at most 200 characters.
if (line.length < 1 || line.length > 200 || line.includes("\n")) {
  throw new Error("entry must be a single line of 1-200 characters");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outputPath = join(outputDir, "entry.txt");
mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, line, "utf8");
