// Fridge Raid Breakfast: The $5 Student Recipe Contest
// Writes one complete 10-minute, high-protein breakfast recipe to /output/entry.txt.
// Node 22, stdlib only.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY = `FRIDGE-RAID POWER SCRAMBLE
10 minutes · 1 pan · ~32 g protein · under $1.50

Ingredients (1 serving):
- 2 large eggs
- 100 g Greek yogurt
- 1 slice bread, torn into bite-size pieces
- 40 g frozen spinach (a good handful)
- 1 spring onion, chopped (or half a small onion)
- 1 tsp butter or oil
- Salt, black pepper, pinch of chilli flakes
- Hot sauce, to serve

Steps:
1. Melt the butter in a pan over medium heat. Add the onion and spinach and cook 2 minutes, until the spinach wilts and the water has gone.
2. Beat the eggs with the yogurt, salt and pepper until smooth.
3. Pour the eggs into the pan, scatter in the bread, and stir gently for 2-3 minutes until just set and still soft.
4. Take off the heat, scatter chilli flakes and spring onion on top, and eat straight from the pan with hot sauce.

Why it works: yogurt makes the eggs custardy, the bread soaks up the eggy goodness, and the spinach sneaks in something green.

Protein: ~32 g per serving.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`wrote /output/entry.txt (${[...ENTRY].length} chars)`);
