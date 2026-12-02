// One Pound, One Perfect Banana Cake — make.fun entry.
// Writes the final recipe text to $MAKEFUN_OUTPUT_DIR/entry.txt.
// Deterministic, no network, no input: the same bytes on every run.
import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const RECIPE = `ONE POUND, ONE PERFECT BANANA CAKE

1 lb each (454g): plain flour, soft butter, caster sugar, eggs (about 8), very ripe bananas (about 4, skins black all over). A deep, golden 23cm cake, damp crumb, banana flavour that fills the kitchen.

Heat oven to 180C (160C fan). Grease and line a 23cm round tin.
Mash bananas to a pulp. Cream butter and sugar 4 min until pale and fluffy. Beat in eggs one at a time, then stir in banana.
Sift in flour, 1 tsp baking powder, pinch of salt; fold until just combined.
Pour in, level top. Bake 55-60 min until a skewer comes out clean and the top springs back. Cool 10 min in tin, then turn out.

VARIATIONS: (1) Chocolate-chip: fold in 100g dark chips. (2) Spiced walnut: 1 tsp cinnamon and a handful of chopped walnuts.

TIPS: (1) Moist crumb: fold, never beat, once flour is in — overmixing makes rubber. (2) Even rise: middle shelf; don't open the door for the first 40 min. (3) Banana flavour: only black-skinned bananas; mash, don't blend.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
// Gate: the entry must be 1-1000 characters of non-whitespace text.
if (RECIPE.length < 1 || RECIPE.length > 1000 || RECIPE.trim().length === 0) {
  throw new Error(`recipe is ${RECIPE.length} characters, outside the 1-1000 gate`);
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), RECIPE, "utf8");
console.log(`wrote ${RECIPE.length} characters to ${join(outDir, "entry.txt")}`);
