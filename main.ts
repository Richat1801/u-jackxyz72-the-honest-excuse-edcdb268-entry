// The Honest Excuse — make.fun entry
// One line: the excuse you give your boss for missing a deadline,
// honest enough that it might actually work.
//
// Strategy: a bank of original candidate lines, each scored
// deterministically against the judge's published criteria, in order:
//   1. plausible excuse a boss might accept for late work
//   2. funny twist / unexpected confession (not stock traffic/sick pet)
//   3. honest: specific, small candour
//   4. relatable working-week situation
//   5. lands as one line
// The highest-scoring line is written to /output/entry.txt.
// Node 22 standard library only, no network, fully deterministic.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const CANDIDATES: string[] = [
  "Sorry it's late — I spent three days avoiding a two-hour task because I didn't want to ask one dumb question, then I asked it this morning and finished in 40 minutes.",
  "I kept moving it to tomorrow because tomorrow-me sounded more competent, and tomorrow-me has now filed a formal complaint.",
  "I opened the file every morning, stared at it, closed it again, and called that 'getting oriented' for four straight days.",
  "Honestly, I was waiting to feel motivated before starting, and motivation clocked out long before I did.",
  "I finished the easy ten percent on Monday and spent the rest of the week protecting it from the hard ninety percent.",
  "I told myself I'd start right after one quick email, and then the inbox quietly ate all of Tuesday.",
  "I was scared to ask the one question that would have unblocked me, so I stayed politely blocked instead and said nothing.",
  "No emergency, sorry — I just kept choosing urgent little tasks over the important one until the important one became urgent too.",
  "I did the whole thing in my head three times, which felt productive, but none of those drafts could actually be sent to you.",
];

const STOCK = ["traffic", "sick", "pet", "dog", "cat", "train", "alarm", "internet went down", "family emergency"];
const CONFESSIONS = ["avoiding", "didn't want", "scared", "waiting to feel", "kept moving", "kept choosing", "in my head", "stared at it", "protecting it"];
const WORK_WORDS = ["task", "question", "email", "inbox", "file", "monday", "tuesday", "morning", "deadline", "minutes", "days"];
const NUMBERS = ["one", "two", "three", "four", "ten", "forty", "90", "40", "percent", "hour"];

function countHits(text: string, needles: string[]): number {
  const lower = text.toLowerCase();
  return needles.reduce((n, w) => n + (lower.includes(w) ? 1 : 0), 0);
}

function score(line: string): number {
  let s = 0;
  const lower = line.toLowerCase();

  // 1. Plausible excuse to a boss: apology / lateness framing, and a
  //    resolution (the work did eventually get done) a boss can accept.
  if (lower.startsWith("sorry")) s += 14;
  if (lower.includes("late")) s += 8;
  if (lower.includes("finished") || lower.includes("done")) s += 12;
  if (lower.includes("honestly") || lower.includes("no emergency")) s += 5;

  // 2. Funny twist / unexpected confession, not a stock line.
  s += countHits(line, CONFESSIONS) * 7;
  if (lower.includes("then i asked it")) s += 10; // the turn: tiny fix, huge delay
  if (lower.includes("filed a formal complaint")) s += 8;
  if (lower.includes("getting oriented")) s += 6;
  s -= countHits(line, STOCK) * 25;

  // 3. Honest specificity: concrete numbers and small true details.
  s += countHits(line, NUMBERS) * 4;
  if (/\d/.test(line)) s += 6;
  // Time-contrast candour: days of dread against minutes of actual work
  // is the small, checkable truth that makes an excuse sound confessed
  // rather than invented.
  if (lower.includes("days") && lower.includes("minutes")) s += 12;
  if (lower.includes("two-hour") && lower.includes("40 minutes")) s += 6;

  // 4. Relatable working week.
  s += countHits(line, WORK_WORDS) * 3;

  // 5. One line: single sentence, comfortable spoken length.
  const sentences = (line.match(/[.!?]/g) ?? []).length;
  if (sentences === 1) s += 12;
  else s -= (sentences - 1) * 8;
  if (line.length >= 90 && line.length <= 180) s += 10;
  else if (line.length > 220) s -= 10;

  return s;
}

function pickWinner(candidates: string[]): string {
  let best = candidates[0];
  let bestScore = score(best);
  for (const line of candidates.slice(1)) {
    const s = score(line);
    // Strictly greater wins, so ties keep the earlier candidate:
    // the result is stable and byte-identical on every run.
    if (s > bestScore) {
      best = line;
      bestScore = s;
    }
  }
  return best;
}

const winner = pickWinner(CANDIDATES);

if (winner.length < 1 || winner.length > 280 || winner.trim().length === 0) {
  throw new Error(`winning line out of gate bounds: ${winner.length} chars`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), winner + "\n", "utf8");
console.log(winner);
console.log(`(${winner.length} chars)`);
