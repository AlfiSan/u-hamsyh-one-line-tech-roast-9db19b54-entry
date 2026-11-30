// One-Line Tech Roast — entry program.
// Writes a single roast line to /output/entry.txt (1-160 chars, no trailing newline).
// The roast: an "AI update" on a dumb appliance adds confident excuses, not competence.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "My toaster got an AI update: it still burns the toast, but now it writes a paragraph explaining why it's the bread's fault.";

if (LINE.length < 1 || LINE.length > 160) {
  throw new Error(`entry line must be 1-160 chars, got ${LINE.length}`);
}
if (LINE.trim().length === 0) {
  throw new Error("entry line must not be only whitespace");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(`wrote ${LINE.length} chars to /output/entry.txt`);
