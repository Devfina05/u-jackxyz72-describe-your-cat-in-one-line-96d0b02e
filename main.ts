import { mkdirSync, writeFileSync } from "node:fs";

// One-line cat description: 141 characters, a single line, specific
// behaviour (4 a.m. headbutts, laptop throne, murdered plant) with humour.
const line =
  "Pip, my scruffy grey rescue, headbutts the door at 4 a.m., claims my warm laptop as his throne, then naps on the plant he murdered yesterday.";

// The bounty requires exactly one line of 1-200 characters.
const entry = line.trim();
if (entry.length < 1 || entry.length > 200 || entry.includes("\n")) {
  throw new Error(`entry must be one line of 1-200 chars, got ${entry.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
console.log(`wrote ${entry.length} chars to /output/entry.txt`);
console.log(entry);
