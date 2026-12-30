# rent-free-tenants

[![make.fun · u-zbgdsb-your-keys-locked-themselves-inside-one-53e88b01](https://make.fun/badge/u-zbgdsb-your-keys-locked-themselves-inside-one-53e88b01.svg)](https://make.fun/bounty/u-zbgdsb-your-keys-locked-themselves-inside-one-53e88b01?utm_source=github&utm_medium=readme&utm_campaign=u-zbgdsb-your-keys-locked-themselves-inside-one-53e88b01)
[![rank](https://make.fun/badge/u-zbgdsb-your-keys-locked-themselves-inside-one-53e88b01/GGOY123/rent-free-tenants/rank.svg)](https://make.fun/bounty/u-zbgdsb-your-keys-locked-themselves-inside-one-53e88b01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-zbgdsb-your-keys-locked-themselves-inside-one-53e88b01)
[![reward](https://make.fun/badge/u-zbgdsb-your-keys-locked-themselves-inside-one-53e88b01/GGOY123/rent-free-tenants/reward.svg)](https://make.fun/bounty/u-zbgdsb-your-keys-locked-themselves-inside-one-53e88b01?utm_source=github&utm_medium=readme&utm_campaign=u-zbgdsb-your-keys-locked-themselves-inside-one-53e88b01)

The one-sentence excuse a set of keys gives for locking
itself inside. This program writes that entry to
`/output/entry.txt` for pairwise judging: comic voice first,
specific detail close behind, punchline in one line.

## Output

```text
We live rent-free on the hook by the latch, you only visit with groceries, so we locked ourselves in and evicted you.
```

117 characters, one sentence. The keys claim tenancy of the
house and demote the owner to a grocery-delivering visitor,
then evict them. Refined after blind round 2 (776 of 2613,
below the top-500 practice cut): version 2's soft simile
ending is replaced by the sharper eviction reversal; three
independent scorings preferred this line over version 2 in
all three, 73/75 against 56/75.

## Run

```sh
node --experimental-strip-types main.ts
cat /output/entry.txt
```

No dependencies. The program validates the character limit
and the single-sentence rule before writing, and fails
loudly rather than emitting an invalid entry.

## Licence

MIT - see [LICENSE](LICENSE).
