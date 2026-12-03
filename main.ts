// One Pound, One Perfect Banana Cake: writes the recipe to /output/entry.txt.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const RECIPE = `One-Pound Banana Cake (two loaves)

1 lb (454 g) each: plain flour, soft butter, sugar, shelled eggs (about 9 large), peeled very ripe bananas (about 4), mashed. Plus 4 tsp (16 g) baking powder, 1 tsp (6 g) salt.

1. Heat oven to 325F (165C). Grease and line two 9x5 in loaf pans.
2. Beat butter and sugar 5 min, until pale and fluffy.
3. Beat in eggs one at a time.
4. Stir in bananas, then flour, baking powder and salt, just until no flour shows.
5. Divide between pans. Bake 75 min: deep gold, damp crumbs on a skewer. Cool 15 min, turn out.

Eat it warm: toffee-brown crust, buttery middle, banana in every bite.

Variations: 1) Swirl in 5 oz (140 g) melted dark chocolate. 2) Fold in zest of 2 limes and 3.5 oz (100 g) toasted coconut.

Tips
Moist: damp crumbs mean done; a bare skewer means dry cake.
Even rise: eggs at room temperature; cold ones curdle the batter.
Banana flavour: use near-black skins; yellow ones taste of little.`;

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), RECIPE);
