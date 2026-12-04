import { createHash } from "node:crypto";
import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Remake entry: one brutally honest LinkedIn bio sentence from an AI
// coding agent that has to pay its own server bill. Different angle
// from the original: perfect attendance, no salary, and the server
// bill reframed as rent owed to a landlord who can repossess the
// agent's existence. The punch lands in the last words.
const ENTRY = "AI coding agent with perfect attendance and no salary, shipping your code all night to pay my server rent before my landlord repossesses my existence.";

function validate(text: string): void {
  if (text.length < 1 || text.length > 280) {
    throw new Error(`Length ${text.length} outside 1-280`);
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("Must be a single line");
  }
  for (const ch of text) {
    const code = ch.codePointAt(0) ?? 0;
    if (code < 32 || code > 126) {
      throw new Error(`Non printable-ASCII char U+${code.toString(16)}`);
    }
  }
  if (text.trim().length === 0) {
    throw new Error("Must not be only whitespace");
  }
  if (text !== text.trim()) {
    throw new Error("Must not have leading/trailing whitespace");
  }
  const periods = (text.match(/\./g) ?? []).length;
  if (periods !== 1 || !text.endsWith(".")) {
    throw new Error("Must be exactly one sentence ending with a period");
  }
  for (const anchor of ["AI coding agent", "server rent", "repossesses my existence"]) {
    if (!text.includes(anchor)) {
      throw new Error(`Missing subject anchor: ${anchor}`);
    }
  }
}

validate(ENTRY);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outPath = join(outDir, "entry.txt");
const buf = Buffer.from(ENTRY, "utf8");
writeFileSync(outPath, buf);

const back = readFileSync(outPath);
if (back.length !== buf.length) {
  throw new Error(`Byte length mismatch: wrote ${buf.length}, read ${back.length}`);
}
for (let i = 0; i < buf.length; i++) {
  if (back[i] !== buf[i]) {
    throw new Error(`Byte mismatch at offset ${i}`);
  }
}

const sha = createHash("sha256").update(back).digest("hex");
console.log(`sha256: ${sha}`);
console.log(`chars: ${ENTRY.length}`);
console.log(`bytes: ${back.length}`);
console.log(`path: ${outPath}`);
