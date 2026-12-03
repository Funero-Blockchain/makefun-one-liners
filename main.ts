// Adulthood, Reviewed in One Sentence: writes the review to /output/entry.txt.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const REVIEW = 'Paid extra for the no-bedtime feature, and it switches itself off on the sofa at 9:15 every night.';

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), REVIEW);
