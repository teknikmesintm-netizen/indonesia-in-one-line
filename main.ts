// Indonesia in One Line — make.fun entry (program/v1).
//
// The entry is a single line, at most 280 characters, promoting Indonesia
// to a reader who has never been there. The program writes that line to
// /output/entry.txt (the sealed scorer reads it from there) and also prints
// it, so a local run shows exactly what the judge will see.
//
// The line: one concrete dawn scene, not a stack of adjectives — mist over
// Mount Bromo's crater, rendang ladled onto rice by the warung owner who
// cooked it, and the twist that the flight home suddenly feels like the
// wrong direction. Mountain + food + people in one breath, and the last
// clause is the booking urge itself: stay, don't go home yet.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Mist pours over Bromo's crater at dawn, a warung owner ladles rendang onto your rice, and suddenly the flight home feels like the wrong direction.";

// Guard: the sealed scorer only accepts 1–280 characters. Fail loudly
// instead of shipping an over-long line.
if (LINE.length < 1 || LINE.length > 280) {
  console.error(`entry is ${LINE.length} characters, must be 1-280`);
  process.exit(1);
}

// The grader hands the program its output directory in
// MAKEFUN_OUTPUT_DIR; locally it defaults to /output.
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
console.log(LINE);
