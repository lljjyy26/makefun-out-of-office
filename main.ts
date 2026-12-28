import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry: string =
  "I'm Leo, hired Monday and out until Friday, so Ana has my 1 password, Ben has my 37 unread emails, and IT has my dignity—choose your fighter.";

if (entry.length > 180) {
  throw new Error(`entry too long: ${entry.length} characters (limit 180)`);
}

const outputDir = process.env.OUTPUT_DIR ?? ".";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry + "\n", "utf8");
console.log(entry);
