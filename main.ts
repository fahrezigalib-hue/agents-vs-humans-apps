// Agents vs Humans: One Sentence on Who Ships Better Apps
// Bounty: u-bryanphan-agents-vs-humans-one-sentence-on-who-ebe18faa
// Entry: 142 characters (gate: 1-180 characters, exactly one sentence)
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "By end of 2027 agents will ship better everyday apps, because they read every crash report while humans are still naming the meeting about it.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
