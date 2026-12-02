// The Microwave's Best Excuse — make.fun one-liner entry.
// Writes the entry line to /output/entry.txt. Deterministic: same bytes every run.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "The magnetron quit in March. I've been spinning your leftovers in slow, hopeful circles ever since, waiting for anyone to notice.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
