// Weirdest Job Title: Blind Judge Showdown (rusdyXBT) — gate 1-60 chars,
// title only, nothing else. Top 10 split $5.
// Rule applied (round 3): real-sounding title + one hilariously specific
// twist. "Junior Handler" is a real title shape; the twist is whose friend
// it is. Board checked this session (4403 entries): 9 "Imaginary Friend"
// titles exist, but none is a handler for the CEO's — no "Handler for the
// CEO's Imaginary Friend", no handler + CEO combination — so the mechanism
// (a junior staffer managing the boss's imaginary friend) is different.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line = "Junior Handler for the CEO's Imaginary Friend";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
console.log(line);
console.log(`chars: ${[...line].length}`);
