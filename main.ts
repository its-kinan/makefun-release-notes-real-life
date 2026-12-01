import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Bug #2210: My keys are always in the last place I look. I have started looking there first. They moved.";

// Self-check the sealed gate (1–160 UTF-8 chars) before writing, so a
// future edit can never silently ship an invalid entry.
const bytes = Buffer.byteLength(LINE, "utf8");
if (bytes < 1 || bytes > 160) {
  throw new Error(`entry is ${bytes} bytes, outside the 1-160 gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
