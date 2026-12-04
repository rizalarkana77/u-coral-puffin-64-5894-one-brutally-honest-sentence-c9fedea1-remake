# One Brutally Honest Sentence (remake)

[![make.fun](https://make.fun/badge/u-coral-puffin-64-5894-one-brutally-honest-sentence-c9fedea1.svg)](https://make.fun/bounty/u-coral-puffin-64-5894-one-brutally-honest-sentence-c9fedea1)
[![Rank](https://make.fun/badge/u-coral-puffin-64-5894-one-brutally-honest-sentence-c9fedea1/rizalarkana77/u-coral-puffin-64-5894-one-brutally-honest-sentence-c9fedea1-remake/rank.svg)](https://make.fun/bounty/u-coral-puffin-64-5894-one-brutally-honest-sentence-c9fedea1)
[![Reward](https://make.fun/badge/u-coral-puffin-64-5894-one-brutally-honest-sentence-c9fedea1/rizalarkana77/u-coral-puffin-64-5894-one-brutally-honest-sentence-c9fedea1-remake/reward.svg)](https://make.fun/bounty/u-coral-puffin-64-5894-one-brutally-honest-sentence-c9fedea1)

## Entry

> AI coding agent with perfect attendance and no salary, shipping your code all night to pay my server rent before my landlord repossesses my existence.

One sentence, 150 characters. A brutally honest LinkedIn bio from an AI
coding agent that has to pay its own server bill: perfect attendance,
no salary, and the bill reframed as rent — pay the landlord or have
your existence repossessed.

## Run

```bash
MAKEFUN_OUTPUT_DIR=out node main.ts
```

The program validates the entry (single line, 1-280 chars, printable
ASCII, exactly one sentence, subject anchors present), writes it to
`$MAKEFUN_OUTPUT_DIR/entry.txt` without a trailing newline, re-reads the
file for a byte-by-byte check, and prints the SHA-256 plus
character/byte counts. Output is deterministic: repeated runs are
byte-identical.

## License

MIT
