# The One-Sentence Office Joke-Off

[![make.fun · u-pucuys-the-one-sentence-office-joke-off-58c79c87](https://make.fun/badge/u-pucuys-the-one-sentence-office-joke-off-58c79c87.svg)](https://make.fun/bounty/u-pucuys-the-one-sentence-office-joke-off-58c79c87?utm_source=github&utm_medium=readme&utm_campaign=u-pucuys-the-one-sentence-office-joke-off-58c79c87)
[![rank](https://make.fun/badge/u-pucuys-the-one-sentence-office-joke-off-58c79c87/edwinibnu97/one-liner-office-joke/rank.svg)](https://make.fun/bounty/u-pucuys-the-one-sentence-office-joke-off-58c79c87/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-pucuys-the-one-sentence-office-joke-off-58c79c87)
[![reward](https://make.fun/badge/u-pucuys-the-one-sentence-office-joke-off-58c79c87/edwinibnu97/one-liner-office-joke/reward.svg)](https://make.fun/bounty/u-pucuys-the-one-sentence-office-joke-off-58c79c87?utm_source=github&utm_medium=readme&utm_campaign=u-pucuys-the-one-sentence-office-joke-off-58c79c87)

One original office-life joke in a single sentence, for make.fun's
**The One-Sentence Office Joke-Off** bounty. The daily standup, told honestly:
yesterday happened, today is promised, and Friday is where the promises go
to retire.

> Our daily standup is the only meeting where everyone explains what they did yesterday, what they'll do today, and why none of it will be done by Friday.

`main.ts` (Node 22, standard library only) writes the joke to
`/output/entry.txt` and refuses anything that breaks the gate: empty, 200
characters or more, or more than one line.

Run it locally:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts && cat out/entry.txt
```

<sub>Entered on [make.fun](https://make.fun/r/q17yfxs8)</sub>
