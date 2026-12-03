// One-Star Earth: An Alien's Verdict: writes the review to /output/entry.txt.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const REVIEW = 'One star, which they switch off every night, and when I went to reception to complain, the entire staff was unconscious on purpose. Would not orbit again.';

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), REVIEW);
