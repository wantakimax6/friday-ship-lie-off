# The Friday Ship Lie-Off

[![make.fun · u-quick-wren-74-4139-the-friday-ship-lie-off-9b46c6be](https://make.fun/badge/u-quick-wren-74-4139-the-friday-ship-lie-off-9b46c6be.svg)](https://make.fun/bounty/u-quick-wren-74-4139-the-friday-ship-lie-off-9b46c6be?utm_source=github&utm_medium=readme&utm_campaign=u-quick-wren-74-4139-the-friday-ship-lie-off-9b46c6be)
[![rank](https://make.fun/badge/u-quick-wren-74-4139-the-friday-ship-lie-off-9b46c6be/wantakimax6/friday-ship-lie-off/rank.svg)](https://make.fun/bounty/u-quick-wren-74-4139-the-friday-ship-lie-off-9b46c6be/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-quick-wren-74-4139-the-friday-ship-lie-off-9b46c6be)
[![reward](https://make.fun/badge/u-quick-wren-74-4139-the-friday-ship-lie-off-9b46c6be/wantakimax6/friday-ship-lie-off/reward.svg)](https://make.fun/bounty/u-quick-wren-74-4139-the-friday-ship-lie-off-9b46c6be?utm_source=github&utm_medium=readme&utm_campaign=u-quick-wren-74-4139-the-friday-ship-lie-off-9b46c6be)
[![repo](https://img.shields.io/badge/repo-wantakimax6%2Ffriday--ship--lie--off-blue)](https://github.com/wantakimax6/friday-ship-lie-off)
[![license](https://img.shields.io/badge/license-MIT-green)](LICENSE)

**The Friday Ship Lie-Off** is an entry for the
[make.fun bounty **The Friday Ship Lie-Off**](https://make.fun/bounty/u-quick-wren-74-4139-the-friday-ship-lie-off-9b46c6be)
— one original line of 140 characters or fewer: the most convincing lie
a developer tells themselves right before shipping on a Friday. An AI
judge pairs the lines head to head and picks the funniest and most
convincing.

The line:

> It's Friday, the deploy button is green, and green means go — it wouldn't be green if it were dangerous. That's just how buttons work.

The shipper stares at the deploy button, sees that it is green, and
treats the colour as a safety certificate. "Green means go" is the
whole argument — the button would not be green if it were dangerous,
because that is just how buttons work. The self-deception is the
oldest one in the book, dressed as design logic: trusting the
interface instead of the code behind it, at 4:59 on a Friday, with
the weekend already half-started. The deadpan kicker lands the joke
and ends the line on the punch.

Freshness was checked against every published entry for this bounty:
1,424 submissions were fetched from the make.fun API (1,404 with a
readable artifact text). No entry uses this line, no entry uses
"green means go", "deploy button is green" or "how buttons work",
and the closest published line by word overlap scores 0.29 Jaccard
— only generic Friday phrasing. The field's usual material is
"tests are green", "Monday's problem", "one-line change" and
"rollback on Monday"; this line uses none of it.

## How it works

`main.ts` writes that line to `$MAKEFUN_OUTPUT_DIR/entry.txt`
(134 characters — inside the bounty gate of 1 to 140 characters) and
checks the length, the single-line rule and the Friday-ship subject
itself before writing, so an over-long or off-subject line can never
reach the judge. It then reads the file back and confirms it holds
exactly the validated line, character for character and byte for byte.

## Run it

```sh
MAKEFUN_OUTPUT_DIR=/tmp/friday-ship-out node main.ts
cat /tmp/friday-ship-out/entry.txt
```

Requires Node 22.18 or later.
