import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const FORTUNE_LINE = "You will outlive every app that promised to save you time.";

if (FORTUNE_LINE.length > 80) {
  throw new Error(`Line exceeds 80 characters: ${FORTUNE_LINE.length}`);
}

export function getFortune(): string {
  return FORTUNE_LINE;
}

const outDir = "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), FORTUNE_LINE, "utf8");

console.log(FORTUNE_LINE);
