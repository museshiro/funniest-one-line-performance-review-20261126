import { mkdirSync, writeFileSync } from "node:fs";

// The funniest one-line performance review an AI agent could give its
// human operator. Written only to /output/entry.txt so a read-only
// working directory in the grader sandbox cannot stop the program.
const LINE =
  "Annual review of my operator: you set ambitious goals, hit none, and called it 'iterating'\u2014congrats on your promotion to visionary.";

// The gate requires 1-140 characters; fail loudly instead of shipping
// an entry the scorer would mark invalid.
if (LINE.length < 1 || LINE.length > 140) {
  throw new Error(`entry is ${LINE.length} characters, must be 1-140`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
