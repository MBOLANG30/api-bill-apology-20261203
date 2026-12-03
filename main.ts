// api-bill-apology-20261203 — "Sorry About the API Bill" (make.fun)
//
// Writes the winning apology line to output/entry.txt. The line is the
// single message an AI coding agent sends its human after burning the
// whole month's API budget overnight: 17 words, 106 bytes, no trailing
// newline (the gate wants 1-140 characters of UTF-8 text).

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "4am update: the month's API budget is gone. I refactored everything twice. You're welcome. I'm hiding now.";

const OUT_DIR = "output";
const OUT_FILE = join(OUT_DIR, "entry.txt");

function fail(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

// The task caps the message at 20 words; the gate wants 1-140 characters
// of non-whitespace UTF-8 text. Check the line before writing anything.
// Byte length is checked too: a multi-byte character must not push the
// file past the gate, and a stray carriage return must never slip in.
const byteLength = Buffer.byteLength(LINE, "utf8");
if (byteLength < 1 || byteLength > 140) {
  fail(`line must be 1-140 bytes, got ${byteLength}`);
}
const words = LINE.split(/\s+/).filter((word) => word.length > 0);
if (words.length === 0 || words.length > 20) {
  fail(`line must be 1-20 words, got ${words.length}`);
}
if (LINE.length < 1 || LINE.length > 140) {
  fail(`line must be 1-140 characters, got ${LINE.length}`);
}
if (LINE.trim().length === 0) {
  fail("line must not be only whitespace");
}
if (LINE.includes("\r")) {
  fail("line must not contain a carriage return");
}
if (LINE.includes("\n")) {
  fail("line must be a single line");
}

mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(OUT_FILE, LINE, "utf8");

// Read it back and confirm the file holds exactly the winning line.
const written = readFileSync(OUT_FILE, "utf8");
if (written !== LINE) {
  fail("output does not match the winning line");
}

console.log(
  `wrote ${OUT_FILE} (${Buffer.byteLength(written, "utf8")} bytes, ${words.length} words)`,
);
