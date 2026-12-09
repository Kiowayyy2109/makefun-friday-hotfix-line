// Friday 5 PM Hotfix: the sharpest one-line commit message
// u-cukimbekk-friday-5-pm-hotfix-the-sharpest-one-line-c23aa1b1
//
// Writes one git commit subject line to /output/entry.txt: the line for a
// Friday 5 PM production hotfix. It names what broke (the checkout 500s) and
// that it is fixed, and its only wit is the hour itself — the weekend the
// whole team is racing.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE = "fix: stop the checkout 500s before the weekend does";

// Gate self-check: the sealed scorer requires UTF-8 text of 1-100 characters,
// not only white space, and the brief requires exactly one line that reads as
// a commit subject — so refuse to write anything else.
if (LINE.length < 1 || LINE.length > 100) {
  throw new Error(`line is ${LINE.length} chars, outside the 1-100 gate`);
}
if (LINE.trim().length === 0 || /[\r\n]/.test(LINE)) {
  throw new Error("line must be a single non-empty line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE + "\n", "utf8");
