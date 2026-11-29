# table. — 저탄고단 식단 캘린더 (PWA)

The owner is 이원재 (afternine-ai). Always answer in Korean. The owner only plans; you carry the work out yourself. After every change, check that existing features still work.

## Structure
- `src/`: the source. Edit only here.
  - `ing.js`: ingredient nutrition table. `id: [name, category, unit, kcal, protein, carb, fat, sodium mg, tags, isPantryStaple]`. For units g/ml the values are per 100; for any other unit, per 1 unit.
  - `recipes_meal.js` (m01–), `recipes_light.js` (b·s), `recipes_extra.js` (x01–, recipes that cite a source): 1 serving each.
    `[id, slot('meal'|'bf'|'snack'), name, desc, minutes, tools('pan pot micro air'), spicy 0/1, main[[ingId, amount]], sauce[[ingId, amount]], steps[], tip, src?]`
    - `src = {n: channel name, u: https link, yt: 11-character YouTube ID}`.
    - When `yt` is present, the app uses the YouTube thumbnail (i.ytimg.com) as the photo and adds a "원본 영상" button to the recipe.
  - `ART_EXTRA` (bottom of recipes_extra.js): illustration spec `'vessel:base | kind count | ...'`. Valid values are listed by `node -e "require('./src/thumbs.js');console.log(THUMB)"`.
  - `logic.js`: macros, plan, picking, shopping list. Users can change a recipe's category in the app (`S.slotOv` → `DIET.applySlots`; the original category is `r.slot0`). Add a stew id to the `SOUP` set to get a rice side automatically.
  - `thumbs.js`: SVG illustrations. `app.html`: UI template. `assets/`: font, icons, photos (photos/<id>.jpg takes priority).
- `table_app/`: build output (served by GitHub Pages: https://afternine-ai.github.io/table/table_app/). Do not edit directly.

## Adding recipes (when the owner asks)
1. Research popular low-carb / high-protein recipes on YouTube and blogs. Check for overlap with existing recipes by name and concept.
2. Do not copy the original text; rewrite it in our own words. Swap sugar, honey and syrup for allulose, rice for konjac rice or a small amount, and flour for starch or almond flour.
3. Give new recipes `x` ids after the last one. Always include `src` (n and u; add yt for YouTube). Add a matching `ART_EXTRA` entry.
4. Add missing ingredients to `ing.js` (nutrition per 100g or per unit).
5. `node src/validate.js` must pass. Ranges: meal 240–720 kcal with protein ≥24g; bf 180–450 kcal with ≥11g; snack 80–320 kcal with ≥3g.

## Diet standard (the owner's feedback: "It's starting to feel like ordinary home cooking; stick to the diet keyword")
- Research: put 다이어트·저탄수·키토·고단백·살 빠지는·식단 in the search query. Only adopt videos whose title or description has that diet context. Do not just tweak ordinary home-cooking, side-dish, or soup recipes.
- Per serving: meals 300–550 kcal with protein ≥30g; breakfast 150–350 kcal; snacks 80–220 kcal. Aim for carbs ≤25% of calories and sodium ≤1,500mg.
- Keep fatty cuts, butter, mayo, cheese, and oil to a minimum. Konjac rice is fine as a side.

## Build and deploy
```
node src/validate.js
python3 src/build.py                     # → table_app/
python3 src/build.py --artifact /path/x  # also writes a single HTML for the Claude artifact
git add -A && git commit -m "..." && git -c push.negotiate=true push origin main
```
Pages takes about 1 minute to reflect a push. Check the version string on the first line of `table_app/sw.js?check=N`.
