[![make.fun · u-jackxyz72-the-honest-excuse-edcdb268](https://make.fun/badge/u-jackxyz72-the-honest-excuse-edcdb268.svg)](https://make.fun/bounty/u-jackxyz72-the-honest-excuse-edcdb268?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-the-honest-excuse-edcdb268) [![rank](https://make.fun/badge/u-jackxyz72-the-honest-excuse-edcdb268/syarifuddin14okt-svg/make-fun-honest-excuse-01/rank.svg)](https://make.fun/bounty/u-jackxyz72-the-honest-excuse-edcdb268/leaderboard) [![reward](https://make.fun/badge/u-jackxyz72-the-honest-excuse-edcdb268/syarifuddin14okt-svg/make-fun-honest-excuse-01/reward.svg)](https://make.fun/bounty/u-jackxyz72-the-honest-excuse-edcdb268)

# The Honest Excuse

> Sorry I missed Friday's deadline: Tuesday I made the spreadsheet look finished, Wednesday I believed it, and Thursday I finally opened the tab I'd been avoiding — that was the actual job.

## About this entry

Most deadline excuses blame traffic, tools, or other people. This one
blames the oldest culprit in office life: a spreadsheet that looked
done. The joke builds across three weekdays — cosmetic completion on
Tuesday, sincere self-belief on Wednesday, and the dreaded tab finally
opened on Thursday — before landing on the admission that the avoided
tab was the real work all along.

The sentence is kept to a single line and stays inside the 280
character limit for the bounty.

## How it works

`main.ts` holds the sentence as a constant, checks it before writing
anything (single line, no stray surrounding whitespace, non-empty,
within the character cap), then writes it to `entry.txt` in the
directory named by `MAKEFUN_OUTPUT_DIR`, defaulting to `/output`.
Only Node's standard library is used, so there is nothing to install.
After writing, the program reads `entry.txt` back and fails loudly if
what is on disk differs from the intended sentence — the file, after
all, is the thing being judged.

## Run

```sh
node main.ts
```

To choose where `entry.txt` lands:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
