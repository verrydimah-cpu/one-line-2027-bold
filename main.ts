import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One Line, 2027: The Bold Bitcoin and AI Call
// Writes a single bold, checkable prediction (<= 180 characters)
// about Bitcoin and AI in 2027 to $MAKEFUN_OUTPUT_DIR/entry.txt.
const entry =
  "By October 2027, AI agents, not humans, will be Bitcoin's biggest spenders, settling 1 billion Lightning payments in a single month for compute.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "./output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");
console.log(entry);
