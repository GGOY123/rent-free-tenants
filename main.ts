// Entry for the Make.Fun bounty "Your Keys Locked Themselves
// Inside - One-Sentence Excuse": one sentence, the excuse the
// keys themselves give for locking themselves inside and leaving
// the owner at the door, at most 200 characters.
// Judge order in the sealed kit brief: (1) the keys' own excuse
// for locking themselves inside; (2) comic voice, self-serving
// and slightly guilty; (3) specific everyday detail; (4) joke
// lands in one line, last words do the work; (5) discipline,
// one sentence, not generic.
// Mechanism: rent-free tenants, refined after blind rounds 1-2.
// The keys claim they live in the house rent-free while the
// owner only visits with groceries - smug, guilty, almost
// reasonable for half a second. Version 1 measured 1122 of
// 2221 in blind round 1 (abstract flip, no physical detail);
// version 2 added the hook by the latch and explicit
// "locked ourselves in" and measured 776 of 2613 in blind
// round 2, still below the top-500 practice cut. Its one
// measured weakness: words spent explaining the tenancy and
// a soft simile ending, "like tenants". This revision keeps
// the physical scene and ends on the sharper reversal,
// "evicted you". In three independent shuffled scorings it
// beat version 2 in all three (73/75 against 56/75), with
// criterion-4 separation in every scoring.
// Provenance: authored in the bounty side chat opened
// 2026-12-29T11:58Z, inside the window from 2026-12-29T08:05Z;
// blind1 refine authored 2026-12-29T17:09Z in the scheduled
// blind1-read run, blind2 refine 2026-12-30T01:07Z in the
// scheduled blind2-read run of the same chat; entry run
// verified in the kit sandbox before push.
import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "We live rent-free on the hook by the latch, you only visit with groceries, so we locked ourselves in and evicted you.";

const GATE_MAX_CHARS = 200;

function assertValidEntry(text: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > GATE_MAX_CHARS) {
    throw new Error(`entry length ${chars} outside 1-${GATE_MAX_CHARS}`);
  }
  if (!text.trim()) {
    throw new Error("entry must not be only whitespace");
  }
  const sentences = text.split(/[.!?]+/).filter((part) => part.trim());
  if (sentences.length !== 1) {
    throw new Error(`entry must be one sentence, found ${sentences.length}`);
  }
}

assertValidEntry(entry);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
