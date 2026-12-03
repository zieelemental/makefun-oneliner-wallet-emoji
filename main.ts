// One Emoji for Your Wallet Today — entry: MELTING FACE (U+1FAE0) 🫠
// The melting face says it all: a wallet slowly melting away —
// value dripping, resolve softening, but still holding a faint smile.
// One emoji, no words, exactly what the bounty asks for.
// Written to entry.txt with no trailing newline — exactly 4 UTF-8 bytes.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), "🫠", "utf8");
