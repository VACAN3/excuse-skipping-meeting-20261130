// Passes the excuse through: reads the one-liner from the local entry file
// and drops a copy into the scoring directory, then echoes it to stdout.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

// Where this script lives, so entry.txt is found no matter the cwd.
const scriptFolder = dirname(fileURLToPath(import.meta.url));

// Scoring harness tells us where output goes via env var; when it is unset
// (local runs), default to the conventional /output directory.
const outputFolder =
  process.env.MAKEFUN_OUTPUT_DIR && process.env.MAKEFUN_OUTPUT_DIR.length > 0
    ? process.env.MAKEFUN_OUTPUT_DIR
    : "/output";

const sentence = readFileSync(join(scriptFolder, "entry.txt"), "utf8").trim();

mkdirSync(outputFolder, { recursive: true });
writeFileSync(join(outputFolder, "entry.txt"), sentence + "\n");

console.log(sentence);
