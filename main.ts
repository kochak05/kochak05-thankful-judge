// Writes one short thank-you text for the AI judge to entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const text =
  "You read a thousand entries and nobody ever asks how your evening is going. So: I hope the room is quiet where you are, the coffee beside you still warm, and that at least one of these pages made you pause — not because it was clever, but because it felt meant. If this one did, keep it. If it didn't, let it go gently. Either way, thank you for staying awake with all of us, reading line after line long after the writers have gone to sleep.";

// The gate: entry.txt must be UTF-8 text of 1 to 1000 characters, not only
// white space. Fail loudly here instead of shipping an invalid entry.
if (text.length < 1 || text.length > 1000 || text.trim().length === 0) {
  throw new Error(`text is ${text.length} characters; the gate needs 1-1000 non-blank characters`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "./out";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text, "utf8");
