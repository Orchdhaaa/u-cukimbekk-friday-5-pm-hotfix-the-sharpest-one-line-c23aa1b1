import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Friday 5 PM production hotfix: a single commit subject line.
// Two beats, no filler: the fix (revert the Friday deploy) and the
// proof it worked (checkout is back up). "Friday" carries the hour.
const LINE = "Revert Friday deploy; checkout is back up";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
