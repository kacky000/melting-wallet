import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Exactly one emoji: what the wallet looks like today (BTC fell about 13% on 3 December).
const text = "🫠";

const seg = [...new Intl.Segmenter("en", { granularity: "grapheme" }).segment(text)];
if (seg.length !== 1) throw new Error(`expected one emoji, got ${seg.length} graphemes`);
const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), text);
