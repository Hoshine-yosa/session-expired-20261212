import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Your session has expired, along with the 47-minute form, the attachment it swore was uploaded, and all memory of which password variant worked. Please log in again.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
