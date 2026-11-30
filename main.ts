// Fortune in One Breath — u-carbon-forge-fortune-in-one-breath-c5dd8626
// Writes one single-sentence fortune (1-80 chars) to /output/entry.txt.
// Deterministic: no network, no randomness, no environment input.

import { mkdirSync, writeFileSync } from "node:fs";

const FORTUNE =
  "Your attention is the only currency no app can print — spend it where it grows.";

// Gate guard: the sealed scorer requires UTF-8 text of 1-80 characters,
// not only whitespace, and the brief requires a single sentence.
const trimmed = FORTUNE.trim();
if (trimmed.length < 1 || trimmed.length > 80) {
  throw new Error(`fortune is ${trimmed.length} chars, must be 1-80`);
}
const sentenceEnders = (trimmed.match(/[.!?]/g) ?? []).length;
if (sentenceEnders !== 1 || !/[.!?]$/.test(trimmed)) {
  throw new Error("fortune must be exactly one sentence");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", FORTUNE + "\n", "utf8");
console.log(FORTUNE);
