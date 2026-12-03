// The Alarm Clock's Funniest Excuse: writes the clock's line to /output/entry.txt.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const CLOCK_SAYS = "I didn't ring because you called me Mom in your sleep, and I'd never been a mother before.";

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), CLOCK_SAYS);
