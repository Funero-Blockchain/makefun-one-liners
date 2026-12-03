// The Seriously Upgraded Fried Rice Recipe: writes the recipe to /output/entry.txt.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const RECIPE = `Brick-Red Butter Fried Rice (serves 2)

3 cups (450 g) cold cooked rice; 200 g chicken thigh, diced; 2 eggs, beaten; 1 cup (130 g) frozen peas; 4 scallions, 3 garlic cloves, 1 tbsp ginger, all chopped; 2 tbsp oil; 1 tbsp butter.
Sauce: 2 tbsp soy sauce, 1 tsp sugar, 1 tsp rice vinegar.
The upgrade: 1 tbsp tomato paste.

1. High heat, 1 tbsp oil: brown chicken 5 min. Remove.
2. Scramble eggs 30 sec, still soft. Remove.
3. Rest of oil, garlic, ginger, scallions 30 sec. Add tomato paste; fry 1 min until brick red.
4. Add rice, press flat, leave 2 min to crisp, toss. Repeat.
5. Add peas 1 min. Pour sauce round the hot edge. Toss in chicken, egg, butter.

Every grain comes out red, buttery and crisp at the edges.

Variations: 1) Shrimp (3 min) with lime. 2) Mushrooms, topped with a runny fried egg.

Tips
Separate: day-old rice, clumps broken up cold.
Smoky: sauce hits the hot pan edge, not the rice.
Never soggy: one thin layer, no lid.`;

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), RECIPE);
