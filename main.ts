// Sell Sunscreen to a Vampire: writes the sales line to /output/entry.txt.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const PITCH = "Vampire sunscreen, SPF 1000: all day long, dinner lies on a beach with its eyes shut and its neck out, and you've slept through 400 summers of it.";

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), PITCH);
