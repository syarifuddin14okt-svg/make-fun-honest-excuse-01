// Honest excuse, one line, no decoration.
//
// The whole program exists to do a small job carefully: take the single
// sentence below, prove it obeys the contest rules, and drop it into
// entry.txt inside whatever output directory the runner hands us.
// Nothing here needs a dependency, so Node's standard library is enough.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

/** Hard ceiling for this bounty, counted in characters. */
const MAX_CHARS = 280;

/**
 * The entry itself. The comedy is in the confession: the spreadsheet
 * was cosmetically complete long before it was actually complete, and
 * the author knew it. Keeping the weekdays in order turns a vague
 * apology into a little three-act timeline of self-deception.
 */
const ENTRY =
  "Sorry I missed Friday's deadline: Tuesday I made the spreadsheet look finished, Wednesday I believed it, and Thursday I finally opened the tab I'd been avoiding — that was the actual job.";

/** Where the runner expects the artefact; /output is the convention. */
function outputDirectory(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR?.trim();
  return fromEnv && fromEnv.length > 0 ? fromEnv : "/output";
}

/**
 * Guard rails, checked before anything touches disk.
 * A valid entry is exactly one trimmed line, non-empty, and short
 * enough. Throwing here is deliberate: a loud failure beats quietly
 * shipping a malformed submission.
 */
function assertWellFormed(text: string): void {
  if (text !== text.trim()) {
    throw new Error("entry carries leading or trailing whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line, line breaks found");
  }
  if (text.length === 0) {
    throw new Error("entry is empty");
  }
  if (text.length > MAX_CHARS) {
    throw new Error(
      `entry runs to ${text.length} characters, ${text.length - MAX_CHARS} over the ${MAX_CHARS} limit — trim before submitting`,
    );
  }
  // A sentence this confessional should still end like a sentence.
  if (!/[.!?]$/.test(text)) {
    throw new Error("entry should finish with terminal punctuation");
  }
}

function main(): void {
  assertWellFormed(ENTRY);

  const dir = outputDirectory();
  mkdirSync(dir, { recursive: true });

  const target = join(dir, "entry.txt");
  writeFileSync(target, ENTRY + "\n", "utf8");

  // Read it back: what landed on disk, not what we meant to write,
  // is what gets judged.
  const onDisk = readFileSync(target, "utf8");
  if (onDisk !== ENTRY + "\n") {
    throw new Error(`verification failed: ${target} does not match the entry`);
  }

  const headroom = MAX_CHARS - ENTRY.length;
  console.log(
    `wrote ${target} (${ENTRY.length}/${MAX_CHARS} characters, ${headroom} to spare)`,
  );
}

main();
