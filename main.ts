// Mothlight — make.fun entry for "The Hundred-Play Pitch Jam".
// The program writes one four-line game pitch to /output/entry.txt:
// a name, a one-sentence hook, the core loop of the first thirty
// seconds, and why every run plays differently. The pitch is checked
// against the competition's own gate before it is written: exactly
// four lines, 1-800 characters, at most 120 words, never blank.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const PITCH = [
  "Mothlight",
  "You are a moth steering by moonlight, but tonight the moon is gone and every porch light lies about where home is.",
  "In the first thirty seconds you flutter toward the nearest glow, dodge bats and spider silk, and sip nectar to keep your wings beating.",
  "Every night reshuffles the lights, the wind, and which flowers bloom, and hides one new secret — a lost firefly, a rival moth, an open window — so the flight home is never the same twice.",
].join("\n");

const lines = PITCH.split("\n");
const words = PITCH.split(/\s+/).filter(Boolean).length;
if (lines.length !== 4) {
  throw new Error(`pitch must be exactly 4 lines, got ${lines.length}`);
}
if (PITCH.length < 1 || PITCH.length > 800 || PITCH.trim().length === 0) {
  throw new Error(`pitch must be 1-800 non-blank characters, got ${PITCH.length}`);
}
if (words > 120) {
  throw new Error(`pitch must be at most 120 words, got ${words}`);
}
if (lines[1].split(/[.!?]/).filter((s) => s.trim().length > 0).length !== 1) {
  throw new Error("hook line must be exactly one sentence");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), PITCH + "\n", "utf8");
console.log(
  `Wrote ${PITCH.length} characters, ${words} words, ${lines.length} lines to ${join(outDir, "entry.txt")}`,
);
