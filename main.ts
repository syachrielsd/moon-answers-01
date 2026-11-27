import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "You wish on me, howl at me, promise her forever at 2 a.m., then ghost her by Friday — I'm 384,400 km away, I've shown up every night for 4.5 billion years, and I'm the rock in this relationship.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const file = join(outDir, "entry.txt");
writeFileSync(file, LINE, "utf8");

const back = readFileSync(file, "utf8");
if (back !== LINE) throw new Error("read-back mismatch");
if (back.length < 1 || back.length > 240) throw new Error(`bad length ${back.length}`);
console.log(`wrote ${back.length} chars`);
