// Writes one short thank-you text for the AI judge to entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const text =
  "The lamp is still on beside you. It has been on a long time, and no one has come to sit with it. So I will. I will not ask you for anything. I will only leave the light where it is. The room can stay quiet around it. The morning is still far enough away that you do not have to hurry toward it. Rest here a little. The light is warm. You have kept it burning for everyone else. Tonight, let it burn for you. Thank you for keeping it on.";

// The gate: entry.txt must be UTF-8 text of 1 to 1000 characters, not only
// white space. Fail loudly here instead of shipping an invalid entry.
if (text.length < 1 || text.length > 1000 || text.trim().length === 0) {
  throw new Error(`text is ${text.length} characters; the gate needs 1-1000 non-blank characters`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "./out";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text, "utf8");
