// One Sentence, One Unpopular Truth: writes the sentence to /output/entry.txt.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const TRUTH = 'Most of what we post for everyone is for one person, and they scrolled past it.';

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), TRUTH);
