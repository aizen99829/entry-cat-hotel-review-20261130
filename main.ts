// SPDX-License-Identifier: MIT
// Cat Hotel Review: One Line, No Mercy — make.fun program/v1 entry.
// The program writes a single one-line hotel review, voiced by the cat
// guest, to /output/entry.txt, then checks its own output against the
// competition gate before exiting. Node 22 stdlib only, no dependencies.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

// The review itself: the cat rates its human the way a guest rates a
// hotel — the sunbeam earns full marks, the staff (the human) does not.
const REVIEW =
  "Five stars for the sunbeam, zero for the staff, who snores in my bed, hogs the warm laundry, and charges rent in cuddles.";

// The gate the sealed scorer applies, mirrored here so the entry grades
// itself before it ever leaves this repo: UTF-8 text, 1 to 159 characters,
// exactly one line, and more than blank space. Anything outside those
// bounds is not a review the judge can read, so it must fail loudly.
const MAX_CHARS = 159;

interface GateReport {
  ok: boolean;
  problems: string[];
}

function gradeReview(text: string): GateReport {
  const problems: string[] = [];
  if (text.length === 0) problems.push("empty: the review holds no text");
  if (text.trim().length === 0) problems.push("blank: the review is only whitespace");
  if (text.length > MAX_CHARS) {
    problems.push(`too long: ${text.length} characters, cap is ${MAX_CHARS}`);
  }
  if (/[\r\n]/.test(text)) problems.push("not one line: the review contains a line break");
  // Control characters would garble the judge's read of the line.
  if (/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/.test(text)) {
    problems.push("control characters present");
  }
  return { ok: problems.length === 0, problems };
}

// Where the text goes. The grader's sandbox provides /output; a local run
// (or a sandbox that hands us a different directory) can point elsewhere
// with ENTRY_OUTPUT, and if the default directory cannot be created the
// program falls back to ./output next to the working directory instead of
// dying on a path problem that has nothing to do with the review.
function resolveOutputPath(): string {
  const fromEnv = process.env.ENTRY_OUTPUT;
  if (fromEnv && fromEnv.trim().length > 0) return fromEnv;
  return join("/output", "entry.txt");
}

function writeReview(text: string, target: string): void {
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, text, "utf8");
}

function writeWithFallback(text: string): string {
  const primary = resolveOutputPath();
  try {
    writeReview(text, primary);
    return primary;
  } catch {
    const fallback = join(process.cwd(), "output", "entry.txt");
    writeReview(text, fallback);
    return fallback;
  }
}

// The run itself: grade the line first, write it only if it passes, and
// say exactly what happened on stdout so a log shows the review, its
// length, and where it landed. A failing grade exits non-zero before any
// file is written, so a bad line can never pose as a valid entry.
function main(): number {
  const report = gradeReview(REVIEW);
  if (!report.ok) {
    for (const problem of report.problems) {
      console.error(`gate failed: ${problem}`);
    }
    return 1;
  }
  const writtenTo = writeWithFallback(REVIEW);
  console.log(REVIEW);
  console.log(`wrote ${REVIEW.length} characters to ${writtenTo}`);
  return 0;
}

// Run only when executed directly (node main.ts), never on import, so the
// grading logic stays reusable without side effects.
const invokedDirectly =
  process.argv[1] !== undefined &&
  import.meta.url === new URL(`file://${process.argv[1]}`).href;

if (invokedDirectly) {
  process.exitCode = main();
}
