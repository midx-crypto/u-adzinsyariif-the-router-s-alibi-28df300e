// The Router's Alibi — make.fun entry.
// Writes one line, the excuse a WiFi router gives for dropping the
// connection at exactly the wrong moment, to /output/entry.txt.
// Gate: UTF-8 text, 1-140 characters, not only whitespace. Node 22, stdlib only.
// The line is a fixed string on purpose: the joke is the entry, and a fixed
// string keeps all runs byte-identical.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY = `I didn't drop you. I heard you say "I work well under pressure" and wanted to test that.`;

if (ENTRY.length < 1 || ENTRY.length > 140 || !ENTRY.trim()) {
  throw new Error(`entry must be 1-140 characters, got ${ENTRY.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
