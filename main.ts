// One-Line Office Joke Laugh-Off: writes the joke to /output/entry.txt.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const JOKE = "My manager praised how much I've grown as a listener this year, which is how I found out I'd been on mute since January.";

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), JOKE);
