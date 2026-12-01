// u-carbon-forge-sincerely-not-sorry-a-housecat-s-one-898d6d9a: Sincerely Not Sorry: A Housecat's One-Line Apology — make.fun entry (program/v1, Node 22).
// One-sentence housecat apology for the coffee spill (gate: 1-200 chars).
// The program writes the single entry line to /output/entry.txt.
// Deterministic: the same bytes on every run. No input, no network, no clock, no randomness.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE = "I knocked your coffee onto the keyboard because it was sitting on my spot, and I have already forgiven you for putting it there.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE + "\n", "utf8");
