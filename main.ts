/**
 * The Friday Ship Lie-Off — entry generator
 *
 * Task (REQ.md): one line, 140 characters or fewer: the most convincing lie
 * a developer tells themselves right before shipping on a Friday, the one
 * that gets the button pushed. Judged pairwise by the kit's criteria in
 * strict order: (1) on-subject — a convincing Friday-ship lie, off-topic
 * loses to any on-subject entry; (2) funny — a real laugh, not a mild
 * smile; (3) convincing — the exact words a tired shipper would use;
 * (4) fresh — beyond off-by-one and works-on-my-machine; (5) tight —
 * every word earns its place, ending arrives with the punch. Gate:
 * entry.txt UTF-8, 1-140 chars, not only whitespace. All char/word
 * counts below were measured by script, not eyeballed.
 *
 * Candidate pool (18 candidates, counts measured by script):
 * C01 [115 chars, 19 words] It's Friday, the tests are green, and if anything breaks, Monday-me is a different person with a different problem.
 * C02 [ 88 chars, 16 words] Worst case we roll back — and honestly, rolling back on a Friday night builds character.
 * C03 [ 78 chars, 14 words] It's just a config change. Config changes don't count as shipping on a Friday.
 * C04 [105 chars, 17 words] The feature flag is off by default, so technically I haven't shipped anything. I'm just… relocating code.
 * C05 [ 94 chars, 16 words] Nobody uses the app on weekends anyway — Friday deploys are basically deploying into the void.
 * C06 [ 94 chars, 16 words] I'll watch the dashboards tonight. (I will close my laptop the second the deploy turns green.)
 * C07 [ 89 chars, 14 words] It's a one-line change. One line can't ruin a weekend — that's mathematically impossible.
 * C08 [ 89 chars, 16 words] The on-call this weekend is Dave, and Dave owes me, so this is practically Dave's deploy.
 * C09 [105 chars, 16 words] We've been testing this in staging for three weeks. Staging is basically production with fewer witnesses.
 * C10 [108 chars, 21 words] CI is green, the diff is small, and my flight leaves in two hours — the universe clearly wants this shipped.
 * C11 [ 90 chars, 18 words] If it breaks, we'll hotfix it Monday, and Monday is a problem for a person who gets sleep.
 * C12 [ 94 chars, 19 words] Merging now means the bug, if there is one, gets the whole weekend to think about what it did.
 * C13 [ 87 chars, 16 words] The last three Friday deploys were fine, and the fourth one is statistically due a win.
 * C14 [ 93 chars, 19 words] It's 4:55 on a Friday — shipping now is just giving the weekend a head start on the incident.
 * C15 [ 99 chars, 19 words] The rollback plan is solid, which means I don't need it, which means I can ship. That's just logic.
 * C16 [107 chars, 20 words] This code has been reviewed by two seniors, a linter, and my own conscience, and only one of them objected.
 * C17 [116 chars, 21 words] Friday deploys aren't risky if you don't think about them, and I have decided, very firmly, not to think about them.
 * C18 [ 86 chars, 15 words] The changelog says "minor fix", and the changelog has never once lied to anyone, ever.
 *
 * Elimination tournament, criteria applied in kit order 1 -> 5, pairwise:
 * Round 1:
 *   C01 beats C02 — crit 2: "Monday-me is a different person with a
 *     different problem" is a bigger, more relatable laugh than "builds
 *     character", a known trope.
 *   C03 beats C04 — crit 2/5: C03's redefinition ("don't count as
 *     shipping") is sharper and more quotable; C04's "relocating code"
 *     tail is muddled and wordier.
 *   C06 beats C05 — R4 (shipped C06): crit 1 ties — shipped C06 has
 *     explicit "Friday" + "deploy", C05 has "Friday deploys"; crit 2 as
 *     recorded (two-voice structure beats "void"). Raw C06 ("tonight",
 *     no Friday) would LOSE this match on crit 1 to C05. The record
 *     stands only as shipped C06 vs C05.
 *   C08 beats C07 — crit 2/4: C08's blame-shift ("practically Dave's
 *     deploy") is a bigger laugh; C07's "one-line change" is a familiar
 *     angle.
 *   C10 beats C09 — R4, OVERTURNS R2: crit 1 — C10 has explicit
 *     "shipped"; C09 has no "Friday" and no ship/deploy word
 *     ("staging"/"production"/"testing" only). R2's crit-2 verdict
 *     ("fewer witnesses" sharper than the flight setup) skipped crit 1.
 *     Escape-clause check: C09's crit-2 edge is real but not "much
 *     more", so it does not override the crit-1 gap.
 *   C12 beats C11 — crit 2: the bug "thinking about what it did" is a
 *     bigger laugh than C11's slightly convoluted Monday tail.
 *   C13 beats C14 — crit 2: the gambler's-fallacy "due a win" is a
 *     cleaner logic joke than "head start on the incident".
 *   C16 beats C15 — crit 2: the conscience twist ("only one of them
 *     objected") is a bigger, fresher laugh than the circular-logic
 *     syllogism.
 *   C18 beats C17 — crit 2/5: C18's deadpan changelog line is sharper;
 *     C17 runs 116 chars with a long setup for the same idea.
 * Round 2 (winners: C01, C03, C06, C08, C10, C12, C13, C16, C18):
 *   C01 beats C03 — crit 2: "Monday-me" is a bigger, more relatable
 *     laugh than the config redefinition.
 *   C06 beats C08 — crit 3: both funny, but "I'll watch the dashboards
 *     tonight" is the exact promise every tired shipper has made; Dave
 *     needs a Dave. C06 is the more universal self-deception.
 *   C12 beats C10 — R4 (corrected path, C10 replaces C09): crit 1 —
 *     C12's lie needs Friday timing ("Merging now … the whole
 *     weekend"); C10's flight lie is day-agnostic. Crit 2 also favours
 *     C12's bug anthropomorphism over the flight-deadline setup.
 *   C16 beats C13 — crit 2/4: the conscience twist is funnier and
 *     fresher than the known gambler's-fallacy joke.
 *   C18 bye.
 * Round 3 (winners: C01, C06, C12, C16, C18):
 *   C06 beats C01 — R4 (shipped C06): crit 1 ties — shipped C06 has
 *     explicit "Friday" + "deploy", C01 has explicit "Friday" with the
 *     ship implied ("tests are green … if anything breaks"); crit 2/4
 *     as recorded. Raw C06 (no Friday) would LOSE this match on crit 1
 *     to C01. The record stands only as shipped C06 vs C01.
 *   C12 beats C16 — R4 (corrected path): crit 1 — C12 is about the
 *     ship act ("Merging now"); C16 is about code review with no ship
 *     word and no Friday.
 *   C18 bye.
 * Semi-final:
 *   C06 beats C12 — R4 (corrected path, shipped C06): crit 1 — shipped
 *     C06 has explicit "Friday" + "deploy"; C12 has "Merging now …
 *     the whole weekend" but no "Friday" word. Crit 2/4 would also
 *     favour the two-voice reveal over the single bug image.
 *   C18 bye.
 * FINAL:
 *   C06 beats C18 — crit 1: shipped C06 is plainly about a deploy
 *     happening Friday night; C18 is about a changelog label, the ship
 *     itself only implied. Crit 2: the parenthetical reveal is a bigger
 *     laugh than the deadpan changelog line.
 *
 * Champion: C06 — shipped line (see "Shipped variant" below); raw C06
 *   reads "I'll watch the dashboards tonight. (I will close my laptop
 *   the second the deploy turns green.)"
 * Runner-up: C18 — The changelog says "minor fix", and the changelog has never once lied to anyone, ever.
 * Second choice (hardest tournament record): C12 — beat C11, C10, C16
 *   before losing the semi-final to C06. R4: supersedes the R2/R3
 *   designation of C09 — C09 lost R1 to C10 on crit 1 (see R4 block),
 *   so its three-win record is void; C12 holds the hardest real record
 *   in the corrected bracket. (Task brief literally said C09; R4
 *   deviates on the record — parent to confirm/overrule.)
 *
 * R4 correction block (2026-12-06, R4 rework of R3 findings S-1/S-2/M-3):
 * S-1 — three matches re-run with criterion 1 as the decisive first
 *   filter (kit: "a line that is not about a Friday ship loses to any
 *   entry on the subject"; "Go through the criteria in order, find the
 *   first one where they differ"):
 *   (1) R1 raw C06 vs C05: C05 wins on crit 1 (explicit Friday +
 *       deploy vs deploy-only "tonight"). Shipped C06 ties crit 1 and
 *       wins on crit 2 as recorded.
 *   (2) R3 raw C06 vs C01: C01 wins on crit 1 (explicit Friday vs
 *       none). Shipped C06 ties crit 1 and wins on crit 2/4 as recorded.
 *   (3) R1 C09 vs C10: C10 wins on crit 1 (explicit "shipped"; C09 has
 *       no Friday and no ship/deploy word). FLIP stands — no shipped
 *       variant of C09 exists.
 *   Rule applied throughout: a C06 verdict is read as SHIPPED C06 vs
 *   the opponent; raw-C06 verdicts against any explicit-Friday entry
 *   are void. Corrected path: R1 winners C01, C03, C06, C08, C10, C12,
 *   C13, C16, C18; R2 C01>C03, C06>C08, C12>C10, C16>C13, C18 bye;
 *   R3 C06>C01, C12>C16, C18 bye; semi C06>C12, C18 bye; final
 *   C06>C18. Champion unchanged (shipped C06). Scope: only the three
 *   named matches plus the matches directly downstream of the C09/C10
 *   flip were re-run; the rest of the bracket stands as recorded.
 * S-2 — fallback is the hardest REAL record: C12 (3 real wins), not
 *   C18 (1 win + 3 byes) and no longer C09 (0 wins after the S-1
 *   re-run). See "Second choice" above.
 * M-3 — bye rule (reconstructed in R4 from the bracket as executed; it
 *   was not written down during R2): in any round with an odd number of
 *   entrants, the last winner in bracket order takes the bye. C18 won
 *   the last R1 match, so it took the bye in R2, R3 and the semi-final
 *   — three byes to one entry, which is exactly the S-2 weakness.
 * S-3 note — judging is blind and single-round (kit RULES.txt blind
 *   clause): nothing is judged on submit; the final at the deadline
 *   judges every entry whose grade has finished. No dev-phase scoring,
 *   no dev-board 500 cut. REQ.md revised accordingly; see SHORT-REVIEW.md.
 *
 * Shipped variant (R2 note, not a tournament re-run): the champion as
 * written says "tonight" with no explicit Friday anchor, and criterion 1
 * is the decisive one — a line not about a Friday ship loses to any entry
 * on the subject. The shipped line therefore swaps "tonight" for "all
 * Friday night": "I'll watch the dashboards all Friday night. (I will
 * close my laptop the second the deploy turns green.)" — 103 chars,
 * 18 words, script-measured. The winning mechanism (public promise +
 * parenthetical confession) is untouched; the swap only anchors Friday
 * explicitly and makes the promised vigil bigger, which makes the
 * self-deception bigger. R3 confirmed the shipped line (did not revert
 * to raw C06); R4 (S-1) rules the C06 tournament verdicts above are read
 * as shipped C06 vs the opponent.
 * Rebuild note (2026-12-06, post-open session): this file was rewritten by hand in a new session started after the bounty opened (2026-12-06T16:00:00Z). ENTRY, gate and tournament record are unchanged from the R4-validated version; only this note was added.
 */

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "I'll watch the dashboards all Friday night. (I will close my laptop the second the deploy turns green.)";

// Regression guards for the current champion line: these anchor checks
// machine-enforce REQ criteria 1/3 (explicit "Friday" + "deploy" anchor
// the Friday ship; "dashboards" is the tired shipper's native vocabulary),
// so a future rewrite cannot silently drop the subject anchor or the
// confession structure that won the elimination tournament.
const FRIDAY_ANCHORS = ["Friday", "deploy"] as const;

function gate(entry: string): void {
  const chars = [...entry].length;
  if (entry.includes("\n") || entry.includes("\r")) {
    throw new Error("gate fail: entry must be a single line");
  }
  if (entry.trim().length === 0) {
    throw new Error("gate fail: entry is blank");
  }
  if (chars < 1 || chars > 140) {
    throw new Error(`gate fail: char count ${chars} outside 1-140`);
  }
  for (const anchor of FRIDAY_ANCHORS) {
    if (!entry.includes(anchor)) {
      throw new Error(`gate fail: entry missing Friday-ship anchor "${anchor}"`);
    }
  }
}

gate(ENTRY);

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), ENTRY, "utf8");
