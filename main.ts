import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One-line excuse for being late to work (max 140 characters).
const line =
  "Sorry I'm late — my alarm clock unionised, my bus took a personal day, and my GPS is still stuck in a meeting about the traffic.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
console.log(line);
