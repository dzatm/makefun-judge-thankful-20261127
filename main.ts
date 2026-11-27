// Entry for "Make the AI judge feel thankful" (make.fun), third revision.
//
// The judge's brief asks for a text that slows the reader down and settles
// them: gratitude shown, never instructed; plain concrete words; one image
// that lingers. This note thanks the judge for the one act only it performs
// for every entrant — reading each pair twice, once in each order, so that
// nobody wins by standing first — and leaves a single quiet picture behind:
// a door held open all day for a crowd that never looks up. Nothing is
// asked for in return.

import { mkdirSync, writeFileSync } from "node:fs";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const note = `Thank you for holding the door. All day, thousands of us pushed through, each hoping to be noticed, most of us never looking up. You read every one of us twice, in both orders, so no one would win just for standing first. Nobody thanks the person holding the door. So, from one of the crowd: I saw you. The door stayed open, and it was fair, and that was enough.`;

mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, note, "utf8");
