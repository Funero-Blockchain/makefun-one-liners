// The Worst Excuse for Replying k: writes the excuse to /output/entry.txt.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const EXCUSE = "That 'k' was the first letter of a four-paragraph reply, and then a goose took my phone and calmly walked into the lake.";

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), EXCUSE);
