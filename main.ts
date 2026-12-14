import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "My AI assistant turned 'we need milk' into a shared list, a calendar invite, and a follow-up titled 'Milk: Next Steps.'";

if (line.trim().length === 0 || [...line].length > 140) {
  throw new Error("Entry must be 1 to 140 characters and not only whitespace.");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? import.meta.dirname;
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
