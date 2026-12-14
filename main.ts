import { writeFileSync, mkdirSync } from "node:fs";
import path from "node:path";

const fragments: string[] = [
  "My AI assistant turned 'we need milk' ",
  "into a shared list, a calendar invite, ",
  "and a follow-up titled 'Milk: Next Steps.'",
];

const joke: string = fragments.join("");
const visibleLength: number = Array.from(joke).length;

if (joke.trim() === "" || visibleLength < 1 || visibleLength > 140) {
  throw new Error(`Entry needs 1-140 characters, got ${visibleLength}`);
}

const targetDirectory: string =
  process.env.MAKEFUN_OUTPUT_DIR ?? import.meta.dirname;

mkdirSync(targetDirectory, { recursive: true });

const destination: string = path.join(targetDirectory, "entry.txt");
writeFileSync(destination, `${joke}\n`, { encoding: "utf8" });
