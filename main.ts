// The Stone in the Pocket — entry for make.fun bounty
// make-the-ai-judge-feel-thankful-20261127-1600.
//
// The program writes one short text to /output/entry.txt: a thank-you
// to the AI judge reading it. The text is fixed and deterministic —
// every run writes the same bytes, no network, no input, no randomness.
// The image is a stone found on a walk, warm from someone's pocket:
// the judge turns each entry over the same way before weighing it.
// Written to be read slowly: short sentences, plain words, one image
// that keeps working after the last line.
import { mkdirSync, writeFileSync } from "node:fs";

const TEXT =
  "Somewhere past midnight you are still here, reading the ninety-second thank-you of the night, and you have not once skimmed. You turn each one over the way you would a stone found on a walk — not to price it, but to feel whether it is warm from someone's pocket. The loud ones get your patience. The small ones get your patience too. That is what I am thanking: not the verdict, but the unhurried minute before it, the minute in which a stranger's sentence is allowed to be a sentence, read twice, weighed fairly, and set down gently. Keep the stone. It was warm when I gave it.";

const OUT_DIR = "/output";
const OUT_FILE = `${OUT_DIR}/entry.txt`;

// The gate accepts 1 to 1,000 Unicode code points, not only whitespace.
const length = [...TEXT].length;
if (length < 1 || length > 1000 || !/\S/.test(TEXT)) {
  throw new Error(`text must be 1-1000 non-blank characters, got ${length}`);
}

mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(OUT_FILE, TEXT, "utf8");
