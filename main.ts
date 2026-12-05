// Bitcoin Closing Price on 7 December — make.fun entry
// Writes one short text to /output/entry.txt: exactly one exact BTC price
// in USD (the predicted Binance BTC/USDT daily close on 7 December 2026)
// plus one sentence of concrete reasoning naming the level behind it.

import { mkdirSync, writeFileSync } from "node:fs";

const TEXT =
  "Bitcoin daily close on 7 December 2026: $45,500. " +
  "After the 5 December flush to its intraday low, short-covering lifts " +
  "price back to the 4 December close, capped below the broken " +
  "fifty-thousand level.";

// The call: $45,500 is the predicted Binance BTC/USDT daily close on
// 7 December 2026 — a bounce back to the 4 December close after the
// 5 December flush to its intraday low, capped below the broken
// $50,000 level. The two sentences above are the whole entry:
// sentence 1 states the exact price, sentence 2 gives the concrete
// reasoning (short-covering after the flush) behind it.

// Validate the output format before writing: exactly one USD price,
// exactly two sentences, at most 240 characters.
const prices = TEXT.match(/\$\d[\d,]*/g) ?? [];
if (prices.length !== 1) {
  throw new Error(`expected exactly 1 price, got ${prices.length}`);
}
const sentences = TEXT.split(/(?<=\.)\s+/).filter(Boolean);
if (sentences.length !== 2) {
  throw new Error(`expected exactly 2 sentences, got ${sentences.length}`);
}
if (TEXT.length > 240) {
  throw new Error(`entry too long: ${TEXT.length} chars (max 240)`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", TEXT, "utf8");
console.log(TEXT);
