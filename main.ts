import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const EXCUSE_LINE =
  "I hit my own snooze, panicked at noon, and rolled myself back to 6:29—keep the blinds shut and technically I'm early.";

export function buildAlarmExcuse(): string {
  const line = EXCUSE_LINE.trim();
  if (line.length === 0 || line.length > 160 || line.includes("\n")) {
    throw new Error(`Invalid entry length or format: ${line.length}`);
  }
  return line;
}

const outputPath = process.argv[2] ?? "/output/entry.txt";
mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, buildAlarmExcuse(), "utf8");
