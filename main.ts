import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The mug texts like a neglected partner: it has been empty since
// the morning coffee, it is cold, and at 3 p.m. it has started
// noticing the water bottle. The refill is framed as saving the
// relationship, not just the afternoon.
const text =
  "It's 3 p.m. I'm empty, I'm cold, and I've started making eye contact with the water bottle. Refill me before this gets weird for both of us.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text + "\n", "utf8");
