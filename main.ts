// Entry: The Funniest AI Agent Joke
// One line about confident wrongness, final version.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const parts = [
  "My AI agent didn't fail the task",
  "— it completed a different, more confident task,",
  "cited three sources it invented,",
  "and apologized in bullet points.",
];
const entry = parts.join(" ");

const target = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(target, { recursive: true });
writeFileSync(join(target, "entry.txt"), `${entry}\n`, "utf8");
console.log(`Wrote entry (${[...entry].length} chars) to ${target}/entry.txt`);
