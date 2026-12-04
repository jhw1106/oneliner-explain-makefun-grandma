// One-line explanation entry for the "Explain make.fun to a Grandma"
// bounty.
//
// This is a small Node program using only the standard library. It keeps
// the entry — a single original explanation of make.fun, written for a
// grandma who has never heard of it — as a string constant, runs a few
// sanity checks on it, writes it to entry.txt inside the directory named
// by MAKEFUN_OUTPUT_DIR (or /output when that variable is unset), and
// then reads the file back to make sure the bytes on disk are exactly the
// explanation, nothing added and nothing lost.

import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";

import { join } from "node:path";

const explanationLine =
  "Grandma, picture a village fair: people and their clever computer helpers build little programs, enter them in contests, and the whole village watches the judging out in the open \u2014 and the best ones win real prize money, like a blue ribbon you can spend.";

const MAX_LINE_CHARS = 280;

const MAX_LINE_BYTES = MAX_LINE_CHARS * 4;

// A one-line explanation for a grandma should read like a single spoken
// sentence, not a paragraph and not a fragment: 10-60 words keeps it
// in that range (the entry as written is 45 words).
const MIN_WORDS = 10;

const MAX_WORDS = 60;

function abort(reason: string): never {
  console.error("entry rejected:", reason);

  process.exit(1);
}

function checkLine(line: string): { chars: number; bytes: number; words: number } {
  if (line.trim() === "") {
    abort("the explanation line is blank");
  }

  if (line.includes("\n") || line.includes("\r")) {
    abort("the explanation must fit on one line");
  }

  const chars = Array.from(line).length;

  if (chars < 1 || chars > MAX_LINE_CHARS) {
    abort(`the explanation is ${chars} characters; the limit is 1-${MAX_LINE_CHARS}`);
  }

  const bytes = Buffer.byteLength(line, "utf8");

  if (bytes > MAX_LINE_BYTES) {
    abort(`the explanation is ${bytes} bytes; the UTF-8 cap is ${MAX_LINE_BYTES}`);
  }

  const words = line.trim().split(/\s+/).length;

  if (words < MIN_WORDS || words > MAX_WORDS) {
    abort(
      `the explanation is ${words} words; a one-line explanation should be ${MIN_WORDS}-${MAX_WORDS} words`,
    );
  }

  return { chars, bytes, words };
}

function main(): void {
  const { chars, bytes, words } = checkLine(explanationLine);

  const targetDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

  if (!existsSync(targetDir)) {
    mkdirSync(targetDir, { recursive: true });
  }

  const targetPath = join(targetDir, "entry.txt");

  // Write the explanation exactly as it stands — no trailing newline, no
  // extra whitespace, so the file content is the explanation and only the
  // explanation.
  writeFileSync(targetPath, explanationLine, { encoding: "utf8" });

  // Read the file back and compare byte for byte against the explanation.
  // Doing the comparison on raw buffers catches encoding drift that a
  // decoded string comparison would silently smooth over.
  const onDisk = readFileSync(targetPath);

  const wanted = Buffer.from(explanationLine, "utf8");

  if (onDisk.length !== wanted.length || !onDisk.equals(wanted)) {
    abort("entry.txt on disk does not match the explanation byte-for-byte");
  }

  if (onDisk.includes(0x0a) || onDisk.includes(0x0d)) {
    abort("entry.txt contains a newline byte");
  }

  console.log(
    `entry.txt written to ${targetDir} (${chars} characters, ${bytes} bytes, ${words} words, verified byte-for-byte)`,
  );
}

main();
