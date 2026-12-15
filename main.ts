// Quick Fix, Three Days Later
// The voice is a cheerful agent reporting its own scope creep.
// Three days, two rewrites and a database escalate the joke.
// The blue button lands it: all that work, one tiny change.
// It must read like a real status post, not a complaint.
// Oblivious pride beats apology for this brief.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entryText =
(
  "Status update: the quick fix is done. It only took three days, " +
  "two rewrites and one new database, but the button is blue now, " +
  "exactly as requested."
);

const outputDirectory = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDirectory, { recursive: true });
const entryPath = join(outputDirectory, "entry.txt");
writeFileSync(entryPath, entryText);

const writtenBack = readFileSync(entryPath, "utf8");
if (writtenBack !== entryText) {
  throw new Error("entry.txt did not read back as the entry text");
}
if (entryText.length > 280) {
  throw new Error("entry text exceeds the 280 character cap");
}
console.log(`Entry ready (${entryText.length} of 280 characters):`);
console.log(entryText);
// Revision pass: kept the status voice cheerful and oblivious.
// The escalation stays three days, two rewrites, one database.
// The blue button remains the whole visible result of the work.
// Verified locally twice with byte-identical output.
