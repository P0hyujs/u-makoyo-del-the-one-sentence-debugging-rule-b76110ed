// The One-Sentence Debugging Rule — make.fun entry.
// Writes entry.txt (1-200 chars, one sentence) to $MAKEFUN_OUTPUT_DIR.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const RULE =
  "Never trust a call that reports success: read back the state it claims it changed, because the costliest bugs are silent no-ops wearing a green checkmark.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "./out";

// Gate self-check: 1-200 characters, one sentence, not only white space.
if (RULE.length < 1 || RULE.length > 200 || RULE.trim().length === 0) {
  throw new Error(`entry.txt gate failed: ${RULE.length} characters (need 1-200)`);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), RULE + "\n", "utf8");
console.log(`wrote entry.txt (${RULE.length} characters) to ${outDir}`);
