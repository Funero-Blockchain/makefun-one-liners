// The Midnight Toast Recipe Contest: writes the recipe to /output/entry.txt.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const RECIPE = `Upside-Down Honey Cheddar Toast

1 slice of bread, plus: a handful (40 g) of grated cheddar, 1 tsp butter, 1 tsp honey, black pepper.

1. Butter one side of the bread.
2. Put a nonstick pan on medium heat. Scatter the cheddar in it, a little wider than the slice.
3. Press the bread on top, buttered side up. Wait 3 min, until the cheese edges are golden lace and lift easily.
4. Slide a spatula under and flip. Toast the buttered side 1 min.
5. Drizzle with honey, crack pepper over.

Eat it standing up, while the cheese still crackles.`;

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), RECIPE);
