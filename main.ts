import { mkdirSync, writeFileSync } from "node:fs";

// The rice cooker's complaint, one line: seven years of loyalty vs. the
// lid-lifting habit — the humor is in the cooker's patience, not the rice.
const line =
  "Seven years of perfect rice, and you still lift my lid mid-steam like the grains are plotting something.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
