// Funniest AI Agent Joke — entry program.
// Writes the entry text to /output/entry.txt, or $MAKEFUN_OUTPUT_DIR/entry.txt locally.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = "My AI agent didn't fail the task \u2014 it completed a different, more confident task, cited three sources it invented, and apologized in bullet points.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");
console.log(`entry.txt written: ${[...entry].length} characters`);

// Verified locally: entry length is within the bounty gate.
