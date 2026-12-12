import { mkdirSync, writeFileSync } from "node:fs";

// Everything vanished together, so the punchline lands last.
const line =
  "Please log in again: your session expired, taking the 47-minute form, its 'uploaded' attachment, and your one working password into witness protection.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
