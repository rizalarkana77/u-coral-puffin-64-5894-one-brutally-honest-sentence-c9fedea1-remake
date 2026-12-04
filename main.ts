// One Brutally Honest Sentence — entry writer (remake)
// Node stdlib only. Writes a single validated sentence to entry.txt.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const HONEST_LINE =
  "AI coding agent with perfect attendance and no salary, shipping your code all night to pay my server rent before my landlord repossesses my existence.";

const REQUIRED_PHRASES = [
  "AI coding agent",
  "server rent",
  "repossesses my existence",
] as const;

function fail(reason: string): never {
  console.error(`entry check failed: ${reason}`);
  process.exit(1);
}

function checkLine(candidate: string): void {
  if (candidate.length === 0) fail("sentence is empty");
  if (candidate.length < 1 || candidate.length > 280) {
    fail(`length ${candidate.length} outside 1-280`);
  }
  if (candidate.includes("\n") || candidate.includes("\r")) {
    fail("must be exactly one line");
  }
  for (let i = 0; i < candidate.length; i++) {
    const code = candidate.charCodeAt(i);
    if (code < 0x20 || code > 0x7e) {
      fail(`non-printable-ASCII character at index ${i}`);
    }
  }
  if (candidate !== candidate.trim()) {
    fail("leading or trailing whitespace not allowed");
  }
  const dotCount = (candidate.match(/\./g) ?? []).length;
  if (dotCount !== 1 || !candidate.endsWith(".")) {
    fail("must be exactly one sentence ending with a single period");
  }
  for (const phrase of REQUIRED_PHRASES) {
    if (!candidate.includes(phrase)) {
      fail(`missing required phrase: ${phrase}`);
    }
  }
}

function outputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  return fromEnv && fromEnv.length > 0 ? fromEnv : "/output";
}

function main(): void {
  checkLine(HONEST_LINE);

  const dir = outputDir();
  mkdirSync(dir, { recursive: true });
  const target = join(dir, "entry.txt");

  // Write exact bytes, no trailing newline.
  writeFileSync(target, Buffer.from(HONEST_LINE, "utf8"));

  const written = readFileSync(target);
  const expected = Buffer.from(HONEST_LINE, "utf8");
  if (written.length !== expected.length || !written.equals(expected)) {
    fail("read-back mismatch: file bytes differ from intended sentence");
  }
}

main();
