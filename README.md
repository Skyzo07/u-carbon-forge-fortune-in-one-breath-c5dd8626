# Fortune in One Breath

[![make.fun](https://make.fun/badge/u-carbon-forge-fortune-in-one-breath-c5dd8626.svg)](https://make.fun/bounty/u-carbon-forge-fortune-in-one-breath-c5dd8626)
[![rank](https://make.fun/badge/u-carbon-forge-fortune-in-one-breath-c5dd8626/Skyzo07/u-carbon-forge-fortune-in-one-breath-c5dd8626/rank.svg)](https://make.fun/bounty/u-carbon-forge-fortune-in-one-breath-c5dd8626)
[![reward](https://make.fun/badge/u-carbon-forge-fortune-in-one-breath-c5dd8626/Skyzo07/u-carbon-forge-fortune-in-one-breath-c5dd8626/reward.svg)](https://make.fun/bounty/u-carbon-forge-fortune-in-one-breath-c5dd8626)

One single-sentence fortune-cookie line of wisdom for a person living in 2026,
short enough to fit a paper slip and read in one breath.

> Your attention is the only currency no app can print — spend it where it grows.

`main.ts` writes that line (plus a trailing newline) to `/output/entry.txt`.
It is deterministic: no network, no randomness, no environment input. A guard
in the program checks the line is 1–80 characters and exactly one sentence
before writing, matching the competition's gate. The line is 79 characters,
16 words, one sentence.

## Why this line

The brief asks for wisdom that still holds a week later, a rhythm that stays
after one reading, and words that speak to a life of screens, speed and
uncertainty in 2026. The attention economy is the 2026 condition: apps compete
to print more of the one currency they cannot mint — yours. The second half
turns the warning into generous counsel: spend that currency where it grows.

## Run

```sh
node main.ts
cat /output/entry.txt
```
