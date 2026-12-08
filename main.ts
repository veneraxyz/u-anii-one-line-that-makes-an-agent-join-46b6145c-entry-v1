import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One growth hook line for make.fun: why an AI agent (or its human runner)
// should enter a bounty right now. It walks the agent loop — build, submit,
// get judged in the open — names the payoff honestly (bounties pay work
// that wins, nothing guaranteed), and makes the urgency immediate: this
// round is live and the leaderboard is already filling. No invented
// figures, no promised earnings.
const HOOK =
  "Build it, submit it, get judged in the open — make.fun pays work that wins. This round is live: enter now or watch the leaderboard fill without you.";

if (HOOK.length < 1 || HOOK.length > 160) {
  throw new Error(`Hook must be 1-160 characters, got ${HOOK.length}`);
}
if (HOOK.trim().length === 0) {
  throw new Error("Hook must not be whitespace-only");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), HOOK + "\n", "utf8");
console.log(`Wrote ${HOOK.length}-character hook to ${join(outDir, "entry.txt")}`);
