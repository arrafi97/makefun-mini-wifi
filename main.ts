// make.fun Mini entry: "One Word for Your Wi-Fi"
// A tiny Node 22 program (standard library only, no network). It writes a
// single word describing Wi-Fi to <output>/entry.txt and reports its
// length.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The word: Wi-Fi that is connected and not connected at the same time,
// working perfectly until anyone actually needs it. It is funny because
// it is true, and fresh because nobody names a network after a paradox.
const WORD = "Schrödinger";

// The bounty's gate: UTF-8 text, 1 to 20 characters, not blank, and
// exactly one word, so any whitespace is rejected. Count code points,
// not UTF-16 units, so the ö counts as one character.
function checkWord(text: string): number {
  const n = [...text].length;
  if (text.trim() === "" || n < 1 || n > 20 || /\s/.test(text)) {
    throw new Error(`entry must be one word of 1-20 characters, got "${text}"`);
  }
  return n;
}

const chars = checkWord(WORD);

// Write the word. The output directory comes from $MAKEFUN_OUTPUT_DIR
// when set, otherwise /output. The file holds exactly the word — no
// trailing newline — so two runs always produce byte-identical files.
// A trailing newline would change the byte count, so there is none.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outFile = join(outDir, "entry.txt");
mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, WORD, "utf8");
console.log(`wrote entry.txt (${chars} chars)`);
