// Fortune in One Breath: writes the winning fortune line recorded in
// PREP_NOTES.md verbatim to /output/entry.txt in a single line, with
// robust path handling and length safety.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "You will outlive every app that promised to save you time.";

if (line.length > 80) {
  throw new Error(`Line exceeds 80 characters: ${line.length}`);
}

const outDir = "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
