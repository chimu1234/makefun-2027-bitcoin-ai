// One Line for 2027: Bitcoin and AI
// Writes the entry — one honest, checkable 2027 prediction — to
// $MAKEFUN_OUTPUT_DIR/entry.txt. Nothing is written into the repo
// itself during grading; the output directory is the only target.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Agent's top pick (revised from candidate C5): one memorable number
// ($180,000), an explicit honest hedge ("My honest bet"), and the
// interaction thesis — AI agents paying each other in Bitcoin.
const ENTRY =
  "My honest bet for 2027: Bitcoin ends the year above $180,000 — not because people buy more of it, but because AI agents start paying each other in Bitcoin instead of asking us.";

// The gate counts characters (1-200), one line, UTF-8. Count code
// points, not UTF-16 units, so the em dash counts as one character.
function charCount(text: string): number {
  return [...text].length;
}

function normalize(text: string): string {
  // Strip stray carriage returns (e.g. CRLF input) and trailing
  // whitespace so the guards judge the line itself, not its framing.
  return text.replace(/\r/g, "").trimEnd();
}

function main(): void {
  const line = normalize(ENTRY);

  // Guards: the gate refuses anything outside 1-200 chars, anything
  // that is only whitespace, or anything that is not a single line.
  if (charCount(line) < 1 || charCount(line) > 200) {
    throw new Error(
      `entry must be 1-200 chars, got ${charCount(line)} chars`,
    );
  }
  if (line.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (line.includes("\n")) {
    throw new Error("entry must be a single line");
  }

  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  // Write exactly the line — no trailing newline, so the file's
  // character count is the line's character count.
  writeFileSync(outPath, line, "utf8");

  // Verify after write: read it back and confirm it is byte-for-byte
  // what was intended and still inside the gate — character count,
  // byte length, and no trailing newline that would change the count.
  const written = readFileSync(outPath, "utf8");
  if (written !== line) {
    throw new Error("verify-after-write failed: file differs from entry");
  }
  const writtenChars = charCount(written);
  if (writtenChars < 1 || writtenChars > 200) {
    throw new Error(
      `verify-after-write failed: file is ${writtenChars} chars, outside 1-200`,
    );
  }
  const expectedBytes = Buffer.byteLength(line, "utf8");
  const writtenBytes = Buffer.byteLength(written, "utf8");
  if (writtenBytes !== expectedBytes) {
    throw new Error(
      `verify-after-write failed: file is ${writtenBytes} bytes, expected ${expectedBytes}`,
    );
  }
  if (written.endsWith("\n")) {
    throw new Error("verify-after-write failed: file has a trailing newline");
  }

  console.log(
    `wrote ${outPath}: ${writtenChars} chars, ${Buffer.byteLength(written, "utf8")} bytes`,
  );
}

main();
