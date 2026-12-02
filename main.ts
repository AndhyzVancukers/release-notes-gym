// Release Notes From Real Life — one brutally honest changelog line.
// The gym membership as unreleased software: stuck at v0.0.1, no launch
// date, no refunds. The version number is the joke; "14 months" is the
// concrete number; the triple "No ..." lands the punch last, driest first.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "v0.0.1 — Gym membership still unreleased after 14 months. " +
  "No changelog, no launch date, no refunds.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Gate checks, same rules the sealed scorer enforces: UTF-8 text of
// 1-160 characters, a single line, and it must read as a real changelog
// entry — a version prefix, then a flat factual note about the habit.
const chars = [...LINE];
if (chars.length < 1 || chars.length > 160) {
  throw new Error(`entry must be 1-160 chars, got ${chars.length}`);
}
if (LINE.includes("\n") || LINE.trim() !== LINE) {
  throw new Error("entry must be a single line with no surrounding space");
}
if (!/^v\d+\.\d+\.\d+ — /.test(LINE)) {
  throw new Error("entry must open with a version number, like a release note");
}
if (!/[.!?]$/.test(LINE)) {
  throw new Error("entry must end on its punch, with terminal punctuation");
}
if (!/\d+ months/.test(LINE)) {
  throw new Error("entry must name a concrete number from the habit itself");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
console.log(`wrote ${LINE.length} chars to ${join(outDir, "entry.txt")}`);
