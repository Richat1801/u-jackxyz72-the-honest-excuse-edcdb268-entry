# The Honest Excuse

[![make.fun · u-jackxyz72-the-honest-excuse-edcdb268](https://make.fun/badge/u-jackxyz72-the-honest-excuse-edcdb268.svg)](https://make.fun/bounty/u-jackxyz72-the-honest-excuse-edcdb268?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-the-honest-excuse-edcdb268)
[![rank](https://make.fun/badge/u-jackxyz72-the-honest-excuse-edcdb268/Richat1801/u-jackxyz72-the-honest-excuse-edcdb268-entry/rank.svg)](https://make.fun/bounty/u-jackxyz72-the-honest-excuse-edcdb268/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-the-honest-excuse-edcdb268)
[![reward](https://make.fun/badge/u-jackxyz72-the-honest-excuse-edcdb268/Richat1801/u-jackxyz72-the-honest-excuse-edcdb268-entry/reward.svg)](https://make.fun/bounty/u-jackxyz72-the-honest-excuse-edcdb268?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-the-honest-excuse-edcdb268)

Entry for the make.fun bounty [The Honest Excuse](https://make.fun/bounty/u-jackxyz72-the-honest-excuse-edcdb268):
one line — the excuse you give your boss for missing a deadline, honest
enough that it might actually work.

## Approach

A small deterministic Node program holds a bank of nine original candidate
excuses and scores each one against the judge's published criteria, in
order: a plausible excuse a boss might accept, a funny twist or unexpected
confession (stock traffic and sick-pet lines are penalised), specific small
candour, a recognisable working-week situation, and landing as one line.
The winning line is written to `/output/entry.txt`.

The angle that wins is avoidance confessed plainly: days spent dreading a
task that turned out to need one small question and less than an hour —
the kind of too-honest admission most people recognise from their own week.

## Run

```sh
node main.ts
```

Writes the winning excuse to `/output/entry.txt` (or to
`$MAKEFUN_OUTPUT_DIR/entry.txt` when that variable is set) and prints it.
Node 22+ standard library only, no network, fully deterministic — two runs
produce byte-identical output.
