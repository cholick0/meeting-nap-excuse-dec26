import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One-line excuse blurted on waking in a meeting.
const line =
  "Sorry, I was listening — I blinked during Q3 and woke up in Q4 to find I'd volunteered for three action items.";

if (line.length < 1 || line.length > 160) throw new Error("entry must be 1-160 characters");

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
