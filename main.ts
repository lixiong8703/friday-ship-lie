/**
 * The Friday Ship Lie-Off — entry generator
 *
 * The task: one line, no more than 140 characters, the most convincing lie
 * a developer tells themselves right before shipping on a Friday — the lie
 * that gets the button pushed.
 *
 * The entries are ranked pairwise, criteria in strict kit order:
 *   1. On subject — it must be a Friday-ship lie; anything off topic
 *      loses to any on-topic line.
 *   2. Funny — a real laugh, not a polite smile.
 *   3. Convincing — the exact words a tired developer would actually say.
 *   4. Fresh — past the off-by-one and works-on-my-machine jokes.
 *   5. Tight — every word earns its place, and the punch lands last.
 *
 * Gate: entry.txt is UTF-8, a single line, 1-140 characters, not blank.
 * All counts quoted in this file were measured by script, not eyeballed.
 *
 * The pool — 18 candidates:
 * C01 [115 chars, 19 words] It's Friday, the tests are green, and if anything breaks, Monday-me is a different person with a different problem.
 * C02 [88 chars, 16 words] Worst case we roll back — and honestly, rolling back on a Friday night builds character.
 * C03 [78 chars, 14 words] It's just a config change. Config changes don't count as shipping on a Friday.
 * C04 [105 chars, 17 words] The feature flag is off by default, so technically I haven't shipped anything. I'm just… relocating code.
 * C05 [94 chars, 16 words] Nobody uses the app on weekends anyway — Friday deploys are basically deploying into the void.
 * C06 [94 chars, 16 words] I'll watch the dashboards tonight. (I will close my laptop the second the deploy turns green.)
 * C07 [89 chars, 14 words] It's a one-line change. One line can't ruin a weekend — that's mathematically impossible.
 * C08 [89 chars, 16 words] The on-call this weekend is Dave, and Dave owes me, so this is practically Dave's deploy.
 * C09 [105 chars, 16 words] We've been testing this in staging for three weeks. Staging is basically production with fewer witnesses.
 * C10 [108 chars, 21 words] CI is green, the diff is small, and my flight leaves in two hours — the universe clearly wants this shipped.
 * C11 [90 chars, 18 words] If it breaks, we'll hotfix it Monday, and Monday is a problem for a person who gets sleep.
 * C12 [94 chars, 19 words] Merging now means the bug, if there is one, gets the whole weekend to think about what it did.
 * C13 [87 chars, 16 words] The last three Friday deploys were fine, and the fourth one is statistically due a win.
 * C14 [93 chars, 19 words] It's 4:55 on a Friday — shipping now is just giving the weekend a head start on the incident.
 * C15 [99 chars, 19 words] The rollback plan is solid, which means I don't need it, which means I can ship. That's just logic.
 * C16 [107 chars, 20 words] This code has been reviewed by two seniors, a linter, and my own conscience, and only one of them objected.
 * C17 [116 chars, 21 words] Friday deploys aren't risky if you don't think about them, and I have decided, very firmly, not to think about them.
 * C18 [86 chars, 15 words] The changelog says "minor fix", and the changelog has never once lied to anyone, ever.
 *
 * How the winner was picked — pairwise elimination, criteria in kit order:
 * Round 1: C01 beats C02 (the "Monday-me" laugh is bigger); C03 beats
 * C04 (the config-change denial is tighter than the feature-flag dodge);
 * C06 beats C05 (the two-voice promise beats deploying into the void);
 * C08 beats C07 (Dave owes me beats one-line-change maths); C10 beats
 * C09 (criterion 1 decides: C10 says "shipped" out loud, C09 has no
 * Friday and no ship or deploy word — R4 overturns the earlier call);
 * C12 beats C11 (the bug thinking all weekend beats the Monday hotfix);
 * C13 beats C14 (the statistically-due win beats the 4:55 head start);
 * C16 beats C15 (two seniors, a linter and a conscience beat the
 * rollback-plan logic loop); C18 beats C17 (the changelog that never
 * lies beats the decision not to think).
 * Round 2: C01 beats C03; C06 beats C08 (the exact promise every tired
 * shipper has made); C12 beats C10 (R4 corrected: C12 needs Friday
 * timing, C10's flight lie works on any day); C16 beats C13; C18 bye.
 * Round 3: C06 beats C01; C12 beats C16 (R4 corrected: C12 is about
 * the ship act, "Merging now", while C16 is about code review, with no
 * ship word and no Friday); C18 bye.
 * Semi-final: C06 beats C12 (R4 corrected: shipped C06 names "Friday"
 * and "deploy" outright; C12 has "Merging now … the whole weekend" but
 * no "Friday" word); C18 bye.
 * Final: C06 beats C18 (shipped C06 is plainly about a deploy on a
 * Friday night; C18 is about a changelog label — and the parenthetical
 * confession is the bigger laugh).
 *
 * Champion: the shipped form of C06. Runner-up: C18. Second choice:
 * C12 — it beat C11, C10 and C16 before losing the semi-final, the
 * hardest real record in the pool at three wins. R4 supersedes the
 * earlier designation of C09: C09 lost round 1 to C10 on criterion 1,
 * so its three-win record is void.
 *
 * R4 notes: criterion 1 was re-run as the decisive first filter; every
 * C06 verdict is read as shipped C06 against its opponent, and any
 * raw-C06 verdict against an explicit-Friday entry is void. In a round
 * with an odd number of entrants, the last winner in bracket order takes
 * the bye. Judging is blind and single-round: nothing is scored on
 * submit, the final at the deadline judges every entry whose grade has
 * finished.
 *
 * Shipped variant: as written, C06 says "tonight" with no explicit
 * Friday anchor, and criterion 1 is decisive — so the shipped line swaps
 * "tonight" for "all Friday night", nothing else changed: 103
 * characters, 18 words, script-measured. The winning mechanism — a
 * public promise plus a parenthetical confession — is untouched.
 *
 * A note on why the parenthesis wins (added in the second pass): the
 * shipped line is two voices in one breath. The outer voice makes the
 * public promise — "I'll watch the dashboards all Friday night" — and
 * the voice in parentheses tells the truth — the laptop closes the
 * second the deploy turns green. Every other finalist has only one
 * voice: C18 is only the label, C12 is only the shrug, C01 is only the
 * deferral to Monday. The parenthesis is what makes the lie convincing,
 * because it is the exact thought a tired shipper has while typing the
 * promise. That is why criteria 2 and 3 land on the same line, and why
 * the Friday anchor in the shipped form matters: without the word Friday
 * the promise could be any night, and criterion 1 would have nothing to
 * hold on to.
 */

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const SHIPPED_LINE =
  "I'll watch the dashboards all Friday night. (I will close my laptop the second the deploy turns green.)";

// These anchors are the subject itself: without "Friday" and "deploy" the
// line could be any night's promise, so the gate refuses to ship it.
const REQUIRED_WORDS = ["Friday", "deploy"];

function checkLine(line: string): void {
  if (/\r|\n/.test(line)) {
    throw new Error("entry must be a single line");
  }
  if (line.trim() === "") {
    throw new Error("entry must not be blank");
  }
  const length = [...line].length;
  if (length < 1 || length > 140) {
    throw new Error(`entry length ${length} is outside 1-140`);
  }
  for (const word of REQUIRED_WORDS) {
    if (!line.includes(word)) {
      throw new Error(`entry is missing the anchor "${word}"`);
    }
  }
}

checkLine(SHIPPED_LINE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), SHIPPED_LINE, "utf8");
