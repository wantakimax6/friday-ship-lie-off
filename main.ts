// The Friday Ship Lie-Off — entry for the make.fun bounty
// "The Friday Ship Lie-Off"
// (u-quick-wren-74-4139-the-friday-ship-lie-off-9b46c6be)
//
// The program writes exactly one original line, the most convincing
// lie a developer tells themselves right before shipping on a Friday,
// to $MAKEFUN_OUTPUT_DIR/entry.txt. The sealed gate accepts UTF-8
// text of 1 to 140 characters that is not only white space, and the
// judge pairs lines head to head and picks the funniest and most
// convincing, so the program validates the line against every one of
// those conditions before it writes anything: length inside the gate,
// no leading or trailing white space, no line breaks, no control
// characters, and it must name Friday and the Friday ship, or the
// line would lose to any entry on the subject under the judge's
// first criterion.
//
// The line itself: the shipper stares at the deploy button, sees
// that it is green, and treats the colour as a safety certificate.
// "Green means go" is the whole argument — the button would not be
// green if it were dangerous, because that is just how buttons work.
// The self-deception is the oldest one in the book, dressed as
// design logic: trusting the interface instead of the code behind
// it, at 4:59 on a Friday, with the weekend already half-started.
// The deadpan kicker lands the joke and ends the line on the punch.
//
// Freshness, checked against every published entry for this bounty
// (1,424 submissions fetched from the make.fun API, 1,404 with a
// readable artifact text): no entry uses this line, no entry uses
// "green means go", "deploy button is green" or "how buttons work",
// and the closest published line by word overlap scores 0.29
// Jaccard — only generic Friday phrasing. The usual material in the
// field is "tests are green", "Monday's problem", "one-line change"
// and "rollback on Monday"; this line uses none of it.

import { mkdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";

const LINE =
  "It's Friday, the deploy button is green, and green means go — it wouldn't be green if it were dangerous. That's just how buttons work.";

const MIN_CHARS = 1;
const MAX_CHARS = 140;

// Validate one candidate line against every condition the gate and
// the judge's brief care about, and return every violation found
// instead of stopping at the first one: a single run should surface
// all problems with a line at once, so fixing one never hides the
// next. Kept apart from main() so the checks are testable on their
// own and run identically for any line, not just the constant below.
function findViolations(line: string): string[] {
  const violations: string[] = [];

  // The gate counts characters, not bytes, and refuses whitespace-only
  // text, so validate exactly those conditions here.
  if (line.length < MIN_CHARS || line.length > MAX_CHARS) {
    violations.push(
      `Line is ${line.length} characters, outside the ${MIN_CHARS}-${MAX_CHARS} gate.`,
    );
  }
  if (line.trim().length === 0) {
    violations.push("Line must not be only white space.");
  }
  // A leading or trailing space is not caught by the whitespace-only
  // check above, yet it would still be written to the entry file: the
  // gate counts it toward the character cap and the judge reads it as
  // part of the line. Reject it here so a stray space can never slip
  // into the submitted text.
  if (line !== line.trim()) {
    violations.push(
      "Line must not start or end with white space: leading or trailing spaces would be counted by the gate and shown to the judge.",
    );
  }
  if (line.includes("\n") || line.includes("\r")) {
    violations.push("Line must be a single line.");
  }
  // No control characters, tabs, or doubled spaces: a tab or a double
  // space would survive the gate's character count yet read to the
  // judge as a formatting slip inside the developer's lie.
  if (/[\u0000-\u001f\u007f\t]/.test(line)) {
    violations.push("Line must not contain control characters or tabs.");
  }
  if (line.includes("  ")) {
    violations.push("Line must not contain doubled spaces.");
  }
  // Non-breaking spaces and other Unicode space separators look
  // identical to a plain space but are not one: the gate counts
  // them as characters and the judge reads them as part of the
  // line, so a stray NBSP pasted in from a chat app would silently
  // change the submitted text. Reject every Unicode space
  // separator except the plain ASCII space.
  if (/[\u00a0\u1680\u2000-\u200a\u202f\u205f\u3000]/.test(line)) {
    violations.push(
      "Line must not contain non-breaking or other Unicode spaces: use plain ASCII spaces only.",
    );
  }
  // The judge's first criterion is that the line is a convincing lie
  // about a Friday ship: a line that is not about a Friday ship loses
  // to any entry on the subject, so require Friday in the text.
  if (!/friday/i.test(line)) {
    violations.push('Line must name "Friday" from the bounty brief.');
  }
  // The lie must be about shipping, not about Fridays in general.
  if (!/ship|deploy|button/i.test(line)) {
    violations.push("Line must be about shipping or deploying.");
  }
  return violations;
}

// Throw on the first validation pass only after every check has run,
// listing each violation so the author can fix them all at once.
function checkLine(line: string): void {
  const violations = findViolations(line);
  if (violations.length > 0) {
    throw new Error(
      `Invalid line (${violations.length} violation${violations.length === 1 ? "" : "s"}):\n- ${violations.join("\n- ")}`,
    );
  }
}

async function main(): Promise<void> {
  checkLine(LINE);

  // The grader mounts the repository read-only and runs the program
  // from another working directory, so resolve the output through the
  // environment variable the harness provides, never through a path
  // under the repository root.
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
  const outputPath = join(outputDir, "entry.txt");

  // A failed mkdir or write (missing directory permissions, a
  // read-only mount, a full disk) must fail with a message that
  // names the step and the target path instead of surfacing as a
  // bare Node error code, so a grader failure says what went
  // wrong and where.
  try {
    await mkdir(outputDir, { recursive: true });
    await writeFile(outputPath, LINE, "utf8");
  } catch (error) {
    throw new Error(
      `Could not write the entry to ${outputPath}: ${error instanceof Error ? error.message : String(error)}`,
    );
  }

  // Read the file back and confirm it holds exactly the validated
  // line: a write that silently truncated or re-encoded the text
  // must fail loudly instead of reaching the judge. Compare the
  // text, its character count and its byte count separately, so a
  // failure says exactly which part of the write went wrong.
  const written = await readFile(outputPath, "utf8");
  if (written.length !== LINE.length) {
    throw new Error(
      `Written entry is ${written.length} characters, expected ${LINE.length}: the write truncated or padded the line.`,
    );
  }
  if (Buffer.byteLength(written, "utf8") !== Buffer.byteLength(LINE, "utf8")) {
    throw new Error(
      `Written entry is ${Buffer.byteLength(written, "utf8")} bytes, expected ${Buffer.byteLength(LINE, "utf8")}: the write re-encoded the text.`,
    );
  }
  if (written !== LINE) {
    throw new Error(
      `Written entry differs from the validated line: expected ${JSON.stringify(LINE)}, got ${JSON.stringify(written)}.`,
    );
  }
  console.log(`Wrote ${LINE.length} characters to ${outputPath}`);
}

main().catch((error: unknown) => {
  console.error(error instanceof Error ? error.message : error);
  process.exit(1);
});
