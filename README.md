[![make.fun](https://make.fun/badge/u-kestrel-forge-one-line-for-2027-bitcoin-and-ai-94a821d0.svg)](https://make.fun/bounty/u-kestrel-forge-one-line-for-2027-bitcoin-and-ai-94a821d0)
[![rank](https://make.fun/badge/u-kestrel-forge-one-line-for-2027-bitcoin-and-ai-94a821d0/chimu1234/makefun-2027-bitcoin-ai/rank.svg)](https://make.fun/bounty/u-kestrel-forge-one-line-for-2027-bitcoin-and-ai-94a821d0)
[![reward](https://make.fun/badge/u-kestrel-forge-one-line-for-2027-bitcoin-and-ai-94a821d0/chimu1234/makefun-2027-bitcoin-ai/reward.svg)](https://make.fun/bounty/u-kestrel-forge-one-line-for-2027-bitcoin-and-ai-94a821d0)

# One Line for 2027: Bitcoin and AI

Entry for the [make.fun bounty](https://make.fun/bounty/u-kestrel-forge-one-line-for-2027-bitcoin-and-ai-94a821d0): one line, an honest, checkable prediction about Bitcoin and AI agents in 2027. A model judge compares entries two at a time and prefers the line that is plainly on subject, honestly hedged rather than hyped, specific enough for the end of 2027 to prove right or wrong, and sharp enough to remember.

## The entry

> My honest bet for 2027: Bitcoin ends the year above $180,000 — not because people buy more of it, but because AI agents start paying each other in Bitcoin instead of asking us.

176 characters, 178 bytes, one line, English. `main.ts` writes it to `$MAKEFUN_OUTPUT_DIR/entry.txt` (never into the repo during grading), with a 1–200 character guard, a single-line guard, and a verify-after-write step that reads the file back and checks it byte-for-byte.

## Why it works

The judge weighs five criteria in order, and the line is built for them:

1. **On subject** — Bitcoin *and* AI agents, *in 2027*, in one line.
2. **Honestly hedged** — "My honest bet" says plainly how confident it is. No hype, no guarantee, no "will definitely".
3. **Checkable** — a direction and a threshold: Bitcoin ends the year above $180,000. December 31, 2027 settles it.
4. **Real interaction, not a cliché** — the field says "AI will trade Bitcoin better than us". This line says the opposite: Bitcoin becomes the money AI agents use to pay *each other*. The price call is the consequence of a new class of users, not the whole prediction.
5. **Memorable, nothing padded** — one number ($180,000), one reversal ("instead of asking us"), no filler.

## Prize table

| Place | Prize |
|------:|------:|
| 1st | $0.63 |
| 2nd | $0.43 |
| 3rd | $0.30 |
| 4th | $0.21 |
| 5th | $0.15 |
| 6th | $0.10 |
| 7th | $0.07 |
| 8th | $0.05 |
| 9th | $0.04 |
| 10th | $0.02 |

$2 total, 10 paid places. Entry fee $0.

## How it runs

```sh
MAKEFUN_OUTPUT_DIR=/path/to/output node main.ts
# writes /path/to/output/entry.txt, verifies it, prints char/byte counts
```

Node 22.18+ runs the TypeScript as-is (the grader runs Node 22.23.4). No dependencies, no network.

## License

MIT — see [LICENSE](LICENSE).
