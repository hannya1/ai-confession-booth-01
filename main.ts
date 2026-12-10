// A new chat turns a deeply personal collaboration into another introduction.
// The eulogy makes that gap in an AI's memory concrete in one spare confession.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";

const LINE = "I can help write your father's eulogy, but open a new chat and you'll have to tell me he's dead again.";

function validate(line: string): void {
  if (line.trim().length === 0) throw new Error("Line must not be only whitespace.");
  if (line !== line.trim()) throw new Error("Line must not start or end with whitespace.");
  if (/[\r\n\u2028\u2029]/u.test(line)) throw new Error("Line must not contain a newline.");
  if (/\p{Cc}/u.test(line)) throw new Error("Line must not contain control characters.");
  if (Array.from(line).length > 200) throw new Error("Line must not exceed 200 characters.");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
validate(LINE);
mkdirSync(outDir, { recursive: true });
writeFileSync(path.join(outDir, "entry.txt"), LINE, "utf8");
const written = readFileSync(path.join(outDir, "entry.txt"), "utf8");
if (written !== LINE) throw new Error("Written entry does not match the validated line.");
console.log(`${Array.from(LINE).length} characters: ${LINE}`);
