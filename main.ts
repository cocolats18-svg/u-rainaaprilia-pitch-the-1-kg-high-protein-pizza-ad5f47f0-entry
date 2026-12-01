// Pitch the 1 kg High-Protein Pizza — entry program.
// Writes one pitch for the 1 kg high-protein pizza to entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "A whole kilo of pizza packing over 110 g of protein: a soft Greek-yoghurt dough base, rich tomato sauce, 250 g of seasoned chicken breast, 150 g of bubbling low-fat mozzarella and sweet roasted peppers, baked golden in your home oven in 20 minutes from shop-bought ingredients — proof that the pizza you crave can also be the protein your gym day deserves.";

const MAX_CHARS = 600;

// Checks the pitch against the gate: UTF-8 text of 1-600 characters,
// not only whitespace, and a single line with no line breaks.
function validateLine(line: string): void {
  const chars = [...line];
  if (chars.length < 1 || chars.length > MAX_CHARS) {
    throw new Error(`entry must be 1-${MAX_CHARS} characters, got ${chars.length}`);
  }
  if (line.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
}

function main(): void {
  validateLine(LINE);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
}

main();
