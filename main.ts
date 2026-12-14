// Taste of Home: One Line, One Trick — entry point.
// Running this file writes the one-line entry to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The line: one named dish, one specific trick (sugar only when the
// tomato juice turns glossy), and the sensory payoff that reads as
// home. The judge weighs mouth-watering first, then humour, then how
// specific and doable the trick is — so the verbs stay edible (hissing,
// drowning the rice) and the trick is a timing anyone can copy.
const entry: string =
  "Grandma's tomato-and-egg: eggs soft-scrambled in lard, tomatoes over still hissing, sugar only when the juice turns glossy, then drown the rice — home is that sweet-sour steam fogging your glasses.";

// Gate: entry.txt must be 1-200 characters; fail loudly instead of
// shipping an invalid line.
if (entry.length < 1 || entry.length > 200) {
  throw new Error(`entry is ${entry.length} chars, gate allows 1-200`);
}
// It is a one-line contest: refuse any line break or padding whitespace
// so the judged text is exactly the single line above.
if (entry !== entry.trim() || /[\r\n]/.test(entry)) {
  throw new Error("entry must be a single unpadded line");
}

const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(out, { recursive: true });
writeFileSync(join(out, "entry.txt"), entry, "utf8");
console.log(entry);
console.log(`(${entry.length} characters)`);
