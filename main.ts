import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Seven years of perfect rice, and you still lift my lid mid-steam like the grains are plotting something.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
