const fs = require('fs');
const path = require('path');

// Angle: a no-shame "fridge raid" speedrun — cheap staples, protein math up front, and A/B swaps like a patch note.
const text = `FRIDGE-RAID PROTEIN SCRAMBLE (10 min, ~38 g protein). You need: 3 eggs, 100 g Greek yogurt, 50 g frozen veg, 30 g oats, 1 slice bread, salt, pepper, chili flakes. Steps: 1) Microwave frozen veg 2 min in a mug. 2) Whisk eggs with yogurt, salt, pepper; stir in veg and oats. 3) Microwave 90 sec, stir, then 60 sec more until just set. 4) Toast the bread, pile the scramble on top, finish with chili flakes. Variations: A) Swap yogurt for cottage cheese for +5 g protein. B) Add leftover chicken or tuna for a bigger plate. Tips: 1) Oats disappear into the eggs and keep you full till lunch. 2) Stop microwaving while still glossy - carryover heat finishes it. 3) No microwave? Same mix, 4 min in a nonstick pan on low.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, 'entry.txt'), text + '\n');
