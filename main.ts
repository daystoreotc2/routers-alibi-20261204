// u-adzinsyariif-the-router-s-alibi-28df300e:
// "The Router's Alibi".
//
// The entry is one funny line in a WiFi router's own voice: its excuse
// for dropping the connection mid-presentation — all inside 140
// characters (verified: 110). The laugh comes from the swerve: the drop
// was deliberate, a sacrifice, not a failure.
//
// The program writes that line to the grader's output directory.
// The kit's competition.yaml names the output file /output/entry.txt,
// so the program writes entry.txt and also prints the line to stdout.
// No network, no randomness, Node 22 stdlib only.
//
// Run locally with:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TEXT = "I dropped you mid-presentation on purpose \u2014 that meeting could have been an email, and I took the hit for you.";

// Guard: the gate rejects entries over 140 characters, so fail loudly
// here rather than shipping an invalid entry.
if (TEXT.length > 140) {
  throw new Error(`entry is ${TEXT.length} chars, over the 140 limit`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), TEXT + "\n");
console.log("wrote entry.txt");
console.log(TEXT);
