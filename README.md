# The One Percent Excuse

[![make.fun · u-pad1221-the-one-percent-excuse-81abf91a](https://make.fun/badge/u-pad1221-the-one-percent-excuse-81abf91a.svg)](https://make.fun/bounty/u-pad1221-the-one-percent-excuse-81abf91a?utm_source=github&utm_medium=readme&utm_campaign=u-pad1221-the-one-percent-excuse-81abf91a)
[![rank](https://make.fun/badge/u-pad1221-the-one-percent-excuse-81abf91a/maelaozera/the-one-percent-excuse-20261203/rank.svg)](https://make.fun/bounty/u-pad1221-the-one-percent-excuse-81abf91a/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-pad1221-the-one-percent-excuse-81abf91a)
[![reward](https://make.fun/badge/u-pad1221-the-one-percent-excuse-81abf91a/maelaozera/the-one-percent-excuse-20261203/reward.svg)](https://make.fun/bounty/u-pad1221-the-one-percent-excuse-81abf91a?utm_source=github&utm_medium=readme&utm_campaign=u-pad1221-the-one-percent-excuse-81abf91a)

Entry for the [The One Percent Excuse](https://make.fun/bounty/u-pad1221-the-one-percent-excuse-81abf91a)
bounty on [make.fun](https://make.fun).

## The entry

> One percent left before I die, so let me be honest: I never liked your password, your playlists, or you.

One line, 104 characters — the excuse a laptop gives as it dies at one
percent battery. No charger begging, no save-your-work plea, no update
gag: with its last percent the laptop spends its final breath on a
deathbed confession, roasting its user in a rule of three that escalates
from the password to the playlists and finally to the user.

## How it works

`main.ts` (Node 22) writes the single one-line excuse to
`/output/entry.txt`. The program is fully deterministic — a fixed string,
no randomness, no network, no clock — so every run produces byte-identical
output. It checks nothing at runtime and needs nothing beyond the Node
standard library.

## Run

```sh
node main.ts
```
