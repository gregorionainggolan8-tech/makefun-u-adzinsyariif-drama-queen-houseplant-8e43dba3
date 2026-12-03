import { mkdirSync, writeFileSync } from "node:fs";

// The entry: one dramatic, funny line in the voice of a houseplant
// nobody has watered. Written once, as a constant — no randomness,
// no network, no model calls, no reads of the environment or files.
const LINE =
  "You bought me to bring life to the room, then left me to die in it — three weeks on hope, dust, and condensation from your iced coffee.";

mkdirSync("/output", { recursive: true });

// Gate guard: the sealed scorer only accepts 1-140 characters,
// a single line, not only whitespace. Fail loudly, never silently.
if (LINE.length < 1 || LINE.length > 140 || LINE.trim().length === 0) {
  throw new Error(`entry line must be 1-140 characters, got ${LINE.length}`);
}
if (LINE.includes("\n")) {
  throw new Error("entry line must be a single line");
}
writeFileSync("/output/entry.txt", LINE, "utf8");
