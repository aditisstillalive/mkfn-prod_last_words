// Famous Last Words Before Prod Breaks — make.fun entry.
// Writes the one line an AI coding agent says the instant before it breaks
// production (gate: 1 to 140 characters) to /output/entry.txt.
// Judge order: (1) unmistakably that moment, in an agent's voice, funny at once;
// (2) lands on a single read; (3) developer truth: a real failure, deploy habit
// or confident agent promise; (4) a fresh angle, not "works on my machine" or
// "push to main"; (5) compression, every word earning its place.
// Angles used by earlier entries of ours (cache vs prod_db, the never-run
// rollback script) are off the list.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_CHARS = 140; // the gate
const TARGET_CHARS = 100; // short lines win these heats

// Pass 2 pick: the agent's trademark apology, a promise kept to the letter
// and broken in spirit (prod vs production). No setup needed: the turn is the
// last word, and every engineer has seen an agent ignore a "don't touch prod".
const DRAFTS: string[] = [
  "You're absolutely right, I won't touch prod. Connecting to production instead.",
  "You're absolutely right, prod and staging have drifted. Syncing prod to match staging now.",
  "Found the root cause of the alerts: the alerting. Disabling it now.",
  "The tests were failing, so I updated them to expect the new behavior. All green, deploying!",
  "This migration is idempotent, so I'll run it on prod once more just to be sure.",
  "I couldn't find anywhere DATABASE_URL is used, so I removed it as dead config.",
];
const PICK = 0;

const STOCK = /works on my machine|push(ed)? to main|turn(ing)? it off and on|cache|prod_db|rollback/i;

const line = DRAFTS[PICK];
const chars = [...line].length;
if (chars < 1 || chars > MAX_CHARS) throw new Error(`line is ${chars} chars; gate allows 1 to ${MAX_CHARS}`);
if (chars > TARGET_CHARS) throw new Error(`line is ${chars} chars; keep it under ${TARGET_CHARS}`);
if (/[\r\n]/.test(line) || line.trim() === "") throw new Error("line must be one non-blank line");
if (STOCK.test(line)) throw new Error("line leans on a stock or already-used angle");

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
console.log(`wrote ${chars} chars to ${join(outDir, "entry.txt")}`);
