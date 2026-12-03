// Late Again: Funniest One-Line Excuse: writes the excuse to /output/entry.txt.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const EXCUSE = "Sorry I'm late, I parallel parked on the first try and had to wait for a witness.";

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), EXCUSE);
