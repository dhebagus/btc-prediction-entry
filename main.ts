import { existsSync, readdirSync, rmSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Forecast target: the daily close of 6 December 2026 (the day after entries close).
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const text =
  "Bitcoin closes 6 December at $55,400. The 11% crash to $52,900 was panic over the NSA/Cloudflare cryptography warning, not a break in supply or demand, so dip buyers lift it back toward the $55,882 top of the crash hour. Wrong if it closes below $52,000.";

// Clean stale output: remove the old entry file and any stale subfolders.
// Never delete the output directory itself.
const entry = join(out, "entry.txt");
if (existsSync(entry)) rmSync(entry);
for (const name of readdirSync(out)) {
  const p = join(out, name);
  if (statSync(p).isDirectory()) rmSync(p, { recursive: true, force: true });
}

writeFileSync(entry, text + "\n", "utf8");
