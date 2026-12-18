// The Funniest Three-Word Production Outage Alert
//
// Drafting notes (candidates considered, then revised):
//   - "Deploy Broke Prod (again)" -- the brief's own shape, and "again"
//     is the generic filler the judge is told to discount. Cut.
//   - "Pager Sang Opera (latency hit the high note)" -- cute, but the
//     parenthetical is decoration, not a specific prod failure. Cut.
//   - "Healthcheck Lied Beautifully (green dashboard, burning prod)" --
//     a clean visual contrast, but healthchecks lying is a well-worn
//     trope; kept as runner-up.
//   - "Retry Storm Summoned (exponential backoff was decorative)" --
//     the joke lands in the parenthetical, which should stay a brief
//     reason. Flipped it: put the punchline in the three alert words
//     and let the parenthetical carry the concrete damage instead.
//   - Final revision added a number for scale: "ate prod" is vague,
//     "4,000 retries a second ate prod alive" is a specific, pictured
//     incident -- the decorative backoff meeting its consequences.
//
// Exactly three words before the parenthesis, one line, <= 140 chars.
const LINE =
  "Backoff Was Decorative (4,000 retries a second ate prod alive)";

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

function validate(line: string): void {
  if (line.length < 1 || line.length > 140) {
    throw new Error(`line must be 1-140 chars, got ${line.length}`);
  }
  if (/[^\x20-\x7e]/.test(line)) {
    throw new Error("line must be printable ASCII only");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("line must be a single line");
  }
  const open = line.indexOf(" (");
  if (open === -1) {
    throw new Error('line must contain " (" before the reason');
  }
  const alertWords = line.slice(0, open).trim().split(/\s+/);
  if (alertWords.length !== 3) {
    throw new Error(
      `alert must be exactly 3 words, got ${alertWords.length}`,
    );
  }
  if (!line.endsWith(")")) {
    throw new Error('line must end with ")"');
  }
  const reason = line.slice(open + 2, -1).trim();
  if (reason.length === 0) {
    throw new Error("parenthetical reason must be non-empty");
  }
  // Revision: tighten validation so a malformed alert cannot slip
  // through on spacing or nesting alone -- no leading/trailing or
  // double spaces anywhere, and the parenthetical reason must not
  // itself contain parentheses (which would blur where it ends).
  if (line !== line.trim() || / {2,}/.test(line)) {
    throw new Error("line must not have leading, trailing, or double spaces");
  }
  if (reason.includes("(") || reason.includes(")")) {
    throw new Error("parenthetical reason must not contain parentheses");
  }
}

validate(LINE);

const outputDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
const outputPath = join(outputDir, "entry.txt");
writeFileSync(outputPath, LINE + "\n", "utf8");

const readBack = readFileSync(outputPath, "utf8").replace(/\n$/, "");
if (readBack !== LINE) {
  throw new Error("read-back verification failed");
}

console.log(LINE);
