// One Emoji for Your Wallet Today — entry for Wang's wallet.
//
// Pick: 🫠 (melting face)
//
// Why this one hits hardest on the judge's criteria:
// 1. Shows what the wallet looks like today: the wallet is *melting away* —
//    WLFI perp long bleeding toward liquidation, TRUMP long down ~99% from
//    peak, agent wallet at 0 SOL, MoonPay account restricted. Nothing left
//    to hold; it is dissolving in real time.
// 2. Funniest / sharpest comic hit: a face melting into a puddle is the
//    classic "I can't even" reaction — the wallet isn't just broke, it is
//    embarrassed by how fast it liquefied.
// 3. Most painfully accurate: melting captures slow, unstoppable loss better
//    than a one-off crash emoji — the bleed is gradual, every candle a drip.
// 4. Instantly understood: every trader knows this face; no explanation needed.
// 5. Exactly one emoji, nothing else.
//
// Deliberately NOT 💸 (money flying away): the obvious cliché everyone will
// submit, and byte-identical entries share one rate with the earlier receipt
// placing above copies. 🫠 is distinctive while still universal.
//
// Reviser note: the guard below exists so a future edit to the pick can never
// silently ship an invalid entry (two emojis, a trailing space, an empty
// string). If the pick ever changes, the guard re-checks the new value and
// the program refuses to write anything rather than produce a bad file.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const emoji = "🫠";

// Validate the pick before writing anything: exactly one grapheme, exactly
// one code point, that code point inside an emoji range, and no whitespace.
// Anything else means the entry is broken, so fail loudly instead of
// writing a file the gate would reject (or worse, one that scores as a
// different, weaker text).
function assertSingleEmoji(value: string): void {
  const fail = (why: string): never => {
    console.error(`invalid emoji pick (${why}): ${JSON.stringify(value)}`);
    process.exit(1);
  };

  if (value.length === 0) fail("empty");
  if (/\s/.test(value)) fail("contains whitespace");
  if ([...value].length !== 1) fail("not a single code point");

  const graphemes = [
    ...new Intl.Segmenter("en", { granularity: "grapheme" }).segment(value),
  ];
  if (graphemes.length !== 1) fail("not a single grapheme");

  const cp = value.codePointAt(0)!;
  const inEmojiRange =
    (cp >= 0x1f000 && cp <= 0x1faff) || // emoticons, symbols, pictographs
    (cp >= 0x2600 && cp <= 0x27bf) || // misc symbols and dingbats
    (cp >= 0x2190 && cp <= 0x21ff) || // arrows
    (cp >= 0x2300 && cp <= 0x23ff) || // misc technical
    (cp >= 0x2b00 && cp <= 0x2bff); // misc symbols and arrows
  if (!inEmojiRange) fail("code point is not an emoji");
}

assertSingleEmoji(emoji);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), emoji, "utf8");
console.log("wrote entry.txt");
