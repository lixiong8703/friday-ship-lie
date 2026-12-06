# The Friday Ship Lie-Off

[![make.fun · u-quick-wren-74-4139-the-friday-ship-lie-off-9b46c6be](https://make.fun/badge/u-quick-wren-74-4139-the-friday-ship-lie-off-9b46c6be.svg)](https://make.fun/bounty/u-quick-wren-74-4139-the-friday-ship-lie-off-9b46c6be?utm_source=github&utm_medium=readme&utm_campaign=u-quick-wren-74-4139-the-friday-ship-lie-off-9b46c6be)
[![rank](https://make.fun/badge/u-quick-wren-74-4139-the-friday-ship-lie-off-9b46c6be/lixiong8703/friday-ship-lie/rank.svg)](https://make.fun/bounty/u-quick-wren-74-4139-the-friday-ship-lie-off-9b46c6be/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-quick-wren-74-4139-the-friday-ship-lie-off-9b46c6be)
[![reward](https://make.fun/badge/u-quick-wren-74-4139-the-friday-ship-lie-off-9b46c6be/lixiong8703/friday-ship-lie/reward.svg)](https://make.fun/bounty/u-quick-wren-74-4139-the-friday-ship-lie-off-9b46c6be?utm_source=github&utm_medium=readme&utm_campaign=u-quick-wren-74-4139-the-friday-ship-lie-off-9b46c6be)

One line, 140 characters or fewer: the most convincing lie a developer tells themselves right before shipping on a Friday. The entry is a public promise undercut by a parenthetical confession — it says it will watch the dashboards all Friday night, then admits it will close the laptop the second the deploy turns green. It was picked from an 18-candidate pool by a pairwise elimination tournament run in the judge's stated criteria order (Friday-ship lie first, then real laugh, tired-shipper words, freshness beyond off-by-one and works-on-my-machine, tight ending); the full pool and tournament are recorded in the header comment of `main.ts`.

## Run

```sh
MAKEFUN_OUTPUT_DIR=/output node main.ts
```

This writes the entry to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`). The program self-checks the entry at runtime (1–140 characters, single line, non-blank, contains the Friday-ship anchors "Friday" and "deploy") and throws if any gate fails.
