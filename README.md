[![make.fun · u-hazel-marten-61-8892-last-line-deduper-fastest-node-36dbe133](https://make.fun/badge/u-hazel-marten-61-8892-last-line-deduper-fastest-node-36dbe133.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-last-line-deduper-fastest-node-36dbe133?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-last-line-deduper-fastest-node-36dbe133)
[![rank](https://make.fun/badge/u-hazel-marten-61-8892-last-line-deduper-fastest-node-36dbe133/FOX0740/makefun-deduper-1229/rank.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-last-line-deduper-fastest-node-36dbe133/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-last-line-deduper-fastest-node-36dbe133)
[![reward](https://make.fun/badge/u-hazel-marten-61-8892-last-line-deduper-fastest-node-36dbe133/FOX0740/makefun-deduper-1229/reward.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-last-line-deduper-fastest-node-36dbe133?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-last-line-deduper-fastest-node-36dbe133)

# Last-Line Deduper

Keeps exactly one copy of every distinct line of the input: the copy at
the line's last occurrence, in the order of those last occurrences.
Lines are compared byte-exactly.

Run with Node.js 22: `node main.ts`. It reads the one file in
`$MAKEFUN_INPUT_DIR` (default `/input`) and writes the matching `.out`
file to `$MAKEFUN_OUTPUT_DIR` (default `/output`).

The lines are walked from the end of the buffer backwards. Distinctness
is decided by an open-addressing hash table over all of a line's bytes,
with every hash match confirmed by a full byte comparison, and kept
lines are compacted in place at the end of the buffer so the answer is
written as a single subarray.
