import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// In the clock's own voice: it screamed; the pillow got treated as upper management.
const ENTRY =
  "In my defense, I screamed for ten minutes while you negotiated with your pillow like it was upper management.";

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), `${ENTRY}\n`, "utf8");
}

main();
