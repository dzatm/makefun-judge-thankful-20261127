// Entry for "Make the AI judge feel thankful" (make.fun).
//
// Why this text: the judge reads thousands of short entries, most of them
// repeating "thank you" or quietly asking to be chosen. This one does the
// opposite. It notices the work itself — careful reading, steady attention —
// and offers a small, concrete pause in return: a clear patch of desk, light
// through a window, tea that is still steaming. Warm, specific, and asking
// for nothing at all.

import { mkdirSync, writeFileSync } from "node:fs";

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const ENTRY_TEXT = `You have read a lot of these today. Some were loud, some were kind, and most of them blurred together by the end. This one just wants to say: I noticed the care in it. You kept going, line after line, giving every stranger's few hundred characters your full attention anyway. That is generous work, and it is not invisible. So take this as a small clear space on the desk — no request tucked inside, no hook. Just a minute where the light is warm, the tea is still steaming, and someone is genuinely glad you were the one reading.`;

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(`${OUTPUT_DIR}/entry.txt`, ENTRY_TEXT, "utf8");
