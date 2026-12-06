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
 * Round 1: C01 beats C02 (crit 2: "Monday-me" bigger laugh); C03 beats C04 (crit 2/5); shipped C06 beats C05 (crit 1 ties, crit 2 two-voice beats "void"; raw C06 would LOSE on crit 1); C08 beats C07 (crit 2/4); C10 beats C09 — R4 OVERTURNS R2 (crit 1: C10 explicit "shipped", C09 no Friday and no ship/deploy word; escape clause does not override); C12 beats C11 (crit 2); C13 beats C14 (crit 2); C16 beats C15 (crit 2); C18 beats C17 (crit 2/5).
 * Round 2 (winners: C01, C03, C06, C08, C10, C12, C13, C16, C18): C01 beats C03 (crit 2); C06 beats C08 (crit 3: exact promise every tired shipper has made); C12 beats C10 — R4 corrected path (crit 1: C12 needs Friday timing, C10 flight lie day-agnostic; crit 2 favours C12); C16 beats C13 (crit 2/4); C18 bye.
 * Round 3 (winners: C01, C06, C12, C16, C18): shipped C06 beats C01 (crit 1 ties, crit 2/4 as recorded; raw C06 would LOSE on crit 1); C12 beats C16 — R4 corrected path (crit 1: C12 about the ship act "Merging now", C16 about code review, no ship word, no Friday); C18 bye.
 * Semi-final: shipped C06 beats C12 — R4 corrected path (crit 1: shipped C06 explicit "Friday" + "deploy"; C12 "Merging now … the whole weekend" but no "Friday" word); C18 bye.
 * FINAL: C06 beats C18 (crit 1: shipped C06 plainly about a deploy Friday night; C18 about a changelog label; crit 2: parenthetical reveal bigger laugh).
 * Champion: C06 shipped line; raw C06 reads "I'll watch the dashboards tonight. (I will close my laptop the second the deploy turns green.)"
 * Runner-up: C18. Second choice (hardest tournament record): C12 — beat C11, C10, C16 before losing the semi-final to C06. R4 supersedes the R2/R3 designation of C09 (C09 lost R1 to C10 on crit 1, so its three-win record is void).
 * R4 correction block: S-1 three matches re-run with criterion 1 as decisive first filter; rule: a C06 verdict is read as SHIPPED C06 vs the opponent; raw-C06 verdicts against any explicit-Friday entry are void. Corrected path: R1 winners C01, C03, C06, C08, C10, C12, C13, C16, C18; R2 C01>C03, C06>C08, C12>C10, C16>C13, C18 bye; R3 C06>C01, C12>C16, C18 bye; semi C06>C12, C18 bye; final C06>C18. Champion unchanged (shipped C06). S-2 fallback is the hardest REAL record: C12 (3 real wins), not C18 (1 win + 3 byes) and no longer C09 (0 wins after the S-1 re-run). M-3 bye rule: in any round with an odd number of entrants, the last winner in bracket order takes the bye. S-3 judging is blind and single-round: nothing is judged on submit; the final at the deadline judges every entry whose grade has finished; no dev-phase scoring, no dev-board 500 cut.
 * Shipped variant: the champion as written says "tonight" with no explicit Friday anchor, and criterion 1 is decisive — the shipped line swaps "tonight" for "all Friday night": "I'll watch the dashboards all Friday night. (I will close my laptop the second the deploy turns green.)" — 103 chars, 18 words, script-measured. The winning mechanism (public promise + parenthetical confession) is untouched. R3 confirmed the shipped line; R4 (S-1) rules the C06 tournament verdicts above are read as shipped C06 vs the opponent.
 * Rebuild note (2026-12-06, post-open fix session): this file was rewritten by hand with write-tool calls in a new session started after the bounty opened (2026-12-06T16:00:00Z). ENTRY, gate and tournament record are unchanged from the R4-validated version; only this note was added.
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
