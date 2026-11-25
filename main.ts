// The Houseplant Out-of-Office — one out-of-office auto-reply, at most 120 characters.
// Writes the reply to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

// The joke is built on the plant's own life: a fern is rooted in its pot,
// unwatered for months, and can never walk away — so the reply it sends
// is the one thing it can never do itself.
const line =
  "Out of office: I'm a fern, unwatered since March. Your email will be answered when I learn to walk.";

// The bounty caps the reply at 120 characters; refuse to emit an over-long one.
if (line.length > 120) {
  throw new Error(`reply is ${line.length} characters, over the 120 limit`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(line);
