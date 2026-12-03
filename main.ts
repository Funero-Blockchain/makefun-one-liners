// Late Line, Big Laugh: writes the one-line excuse to /output/entry.txt.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const EXCUSE = "Sorry I'm late, I held the door for someone half a mile away, and they did the polite little jog the whole way.";

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), EXCUSE);
