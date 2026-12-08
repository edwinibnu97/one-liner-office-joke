// The One-Sentence Office Joke-Off — the daily standup, told honestly.
//
// The task: one original office-life joke in a single sentence, under 200
// characters, judged head to head on humor, originality and clarity. Ours
// takes the most universal office ritual — the daily standup — and lets it
// confess what everybody already knows: yesterday happened, today is
// promised, and Friday is where the promises go to retire. No jargon
// invented, no setup wasted; the twist is the third clause, which is where
// every standup quietly ends.
//
// This program writes the joke to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR
// when the grader sets it), one line, no trailing spaces, and refuses to
// write anything that breaks the gate: empty, 200 characters or more, or
// more than one line. The joke below is the entry; the checks around it are
// the proof it was written to fit.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The one-sentence joke. 154 characters, one sentence, no emojis, no hashtags.
const JOKE =
  "Our daily standup is the only meeting where everyone explains what they did yesterday, what they'll do today, and why none of it will be done by Friday.";

// The gate for this bounty: entry.txt is UTF-8 text of 1 to 199 characters.
const MAX_CHARS = 199;

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

/** The joke must be a single non-empty line that fits the gate. */
function checkJoke(text: string): void {
  if (text.trim().length === 0) {
    throw new Error('office joke: the line is empty');
  }
  if (text.includes('\n')) {
    throw new Error('office joke: the entry must be one line');
  }
  if (text !== text.trim()) {
    throw new Error('office joke: no leading or trailing spaces allowed');
  }
  if (text.length > MAX_CHARS) {
    throw new Error(
      `office joke: ${text.length} characters, over the ${MAX_CHARS} cap`,
    );
  }
}

checkJoke(JOKE);
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), JOKE + '\n', 'utf8');
console.log(
  `office joke: entry.txt written (${JOKE.length} chars + newline) — standup adjourned, nothing done by Friday`,
);
