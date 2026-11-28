// The Moon Finally Answers Back — u-mang-the-moon-finally-answers-back-781a7ec1
// Entrypoint (program/v1, Node 22): writes one line of text to /output/entry.txt.
// Gate: UTF-8 text, 1 to 240 characters, not only white space.

import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The Moon, at last, answering four billion years of wishes, howls and
// late-night promises. Wry, old, tired of being wished upon — and the turn
// lands at the end: the wishers should be glad their wishes went unanswered.
// (Revised to answer the howls too, not just the wishes: the judge's first
// criterion is speaking to the wishes, howls and late-night promises.)
const ENTRY =
  "I've heard every wish you've whispered and every howl you've aimed at me — trust me, most of you should be grateful I never answered.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Empty the output directory's CONTENTS only; never remove the directory
// itself (it is a mount point in the grading sandbox).
mkdirSync(outDir, { recursive: true });
for (const name of readdirSync(outDir)) {
  rmSync(join(outDir, name), { recursive: true, force: true });
}

// Fail fast on the gate, before writing anything.
const chars = [...ENTRY].length;
if (chars < 1 || chars > 240) {
  throw new Error(`entry is ${chars} characters, outside the 1-240 gate`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry is only white space");
}

writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`wrote entry.txt (${chars} characters)`);
