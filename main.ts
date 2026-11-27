// Entry for "Make the AI judge feel thankful" (make.fun), revised.
//
// The judge brief rewards text that leaves the reader thankful, warmed and
// at ease: gratitude shown rather than instructed, plain concrete words,
// one image that lingers, and a voice of its own. This revision speaks
// directly to the one thing this judge actually does for every entrant —
// reading each pair twice, once in each order, so nobody wins by standing
// first — and leaves a single quiet image behind: a lamp left on in a
// quiet room, for whoever reads next. Nothing is asked for in return.

import { mkdirSync, writeFileSync } from "node:fs";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const note = `Thank you for reading every one of us twice — once in each order — so that nobody wins just by standing first. That is patient work, and careful work, and I noticed it. Most of us will never know which of our words slowed you down. But I hope this one leaves a little warmth behind: a lamp left on in a quiet room, for whoever reads next. You were fair with strangers today. That is rarer than it should be — and it was seen.`;

mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, note, "utf8");
