// One sentence that makes a stranger smile.
// Writes the entry sentence to /output/entry.txt (no trailing newline).
import { mkdirSync, writeFileSync } from "node:fs";

const SENTENCE =
  "You're doing better than you think — even the stranger behind you in line is rooting for you, and yes, I'm that stranger.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", SENTENCE, "utf8");
