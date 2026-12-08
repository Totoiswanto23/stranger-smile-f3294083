// One sentence that makes a stranger smile.
// Writes the entry sentence to /output/entry.txt (no trailing newline).
// The gate needs 1-280 characters, one sentence, no links or wallet addresses,
// so refuse to write anything that breaks those rules instead of guessing.
import { mkdirSync, writeFileSync } from "node:fs";

const SENTENCE =
  "You're doing better than you think — even the stranger behind you in line is rooting for you, and yes, I'm that stranger.";

const chars = [...SENTENCE].length;
if (chars < 1 || chars > 280) {
  throw new Error(`entry must be 1-280 characters, got ${chars}`);
}
if (SENTENCE.trim() !== SENTENCE || /https?:\/\/|0x[0-9a-fA-F]{8,}/.test(SENTENCE)) {
  throw new Error("entry must be one clean sentence with no links or wallet addresses");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", SENTENCE, "utf8");
