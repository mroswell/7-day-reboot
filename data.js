// =====================================================
// 7-DAY REBOOT TRACKER - ALL PROGRAM DATA
// Gustavo's 7-Day Reboot, Reset & Detox Program
// "The Power of Us" - Special Edition w/ Katherine Lawrence
// & "Beauty & The Feast" (Food Saved Me Institute)
// Wed Jul 8 - Tue Jul 14, 2026
// =====================================================

const START_DATE = '2026-07-08'; // Day 1 = Wednesday, July 8, 2026
                                 // Day 0 = Prep day (Tue, July 7)

// Two live Zoom sessions every day, plus a one-time orientation replay.
// Zoom access details are loaded from a LOCAL-ONLY, git-ignored file
// (zoom-config.js) so the join link + passcode are never published to the
// public repo. If that file is absent (as on the public site), these are null
// and the Join button / console log simply don't appear.
const ZOOM_CFG = (typeof window !== 'undefined' && window.ZOOM_CONFIG) || {};

const PROGRAM_MEETINGS = {
  // The SAME Zoom link is used for every live session (orientation + Days 1–7).
  joinUrl: ZOOM_CFG.joinUrl || null,
  am: '6:00 a.m. Pacific · 7:00 MT · 8:00 CT · 9:00 a.m. Eastern',
  pm: '4:00 p.m. Pacific · 5:00 MT · 6:00 CT · 7:00 p.m. Eastern',
  orientation: {
    title: 'Orientation Session — Sat, Jul 5, 7:00 p.m. ET',
    desc: 'Join live (or watch the replay) before Day 1. It covers the daily schedule, compliant foods, prep, and medical recommendations. You get one-year access to all replays. Live sessions then run twice daily on Days 1–7.'
  }
};

// Meeting ID / passcode: never rendered in the UI; app.js logs them to the
// browser console when present (open DevTools → Console).
const ZOOM_MEETING_ID = ZOOM_CFG.meetingId || null;
const ZOOM_PASSCODE = ZOOM_CFG.passcode || null;

// 7-day meal plan. Each slot is a list of options ("choose one").
// Option = { name, recipe?, videoUrl?, ref?, note? }
//   recipe   -> full recipe id in RECIPES (tap to open)
//   videoUrl -> external demo video (no written recipe provided)
//   ref      -> book reference, e.g. "Live Your Healthiest Life" (LYHL) page
//   note     -> short guidance for that option
// A day may also carry a day-level `note` banner (special days).
const MEAL_PLAN = {
  1: {
    breakfast: [
      { name: 'Beauty Oatmeal', recipe: 'beauty-oatmeal' },
      { name: 'Sweet Potato Breakfast Bowl', recipe: 'sweet-potato-breakfast-bowl' },
      { name: 'Savory Breakfast Hash', recipe: 'savory-breakfast-hash' }
    ],
    lunch: [
      { name: 'Weight Loss Soup', recipe: 'weight-loss-soup', note: 'Start lunch with this' },
      { name: 'Basic Delicious Salad', recipe: 'basic-delicious-salad', note: 'Or start with this' },
      { name: 'The Glow Bowl', recipe: 'the-glow-bowl', note: 'Main dish' }
    ],
    dinner: [
      { name: 'Weight Loss Soup', recipe: 'weight-loss-soup', note: 'Start dinner with this' },
      { name: 'Green Sauté', recipe: 'green-saute', videoUrl: 'https://vimeo.com/935070404/59265035f3', note: "Katherine's Savory Collard Greens (video demo)" },
      { name: 'Beauty Stir Fry', recipe: 'beauty-stir-fry', note: 'Main dish' }
    ]
  },
  2: {
    breakfast: [
      { name: 'Beauty Oatmeal', recipe: 'beauty-oatmeal', note: 'Same options as Day 1' },
      { name: 'Sweet Potato Breakfast Bowl', recipe: 'sweet-potato-breakfast-bowl' },
      { name: 'Savory Breakfast Hash', recipe: 'savory-breakfast-hash' }
    ],
    lunch: [
      { name: 'Weight Loss Soup', recipe: 'weight-loss-soup', note: 'Start with soup, salad, or green sauté' },
      { name: 'Basic Delicious Salad', recipe: 'basic-delicious-salad' },
      { name: 'Burrito Bowl', recipe: 'burrito-bowl', note: 'Brown rice, beans, lettuce, tomato, corn, salsa & "fajita mix"' }
    ],
    dinner: [
      { name: 'Weight Loss Soup', recipe: 'weight-loss-soup', note: 'Or salad (with shredded beets) or green sauté first' },
      { name: 'Mashed Potatoes with Butternut Squash', recipe: 'mashed-potatoes-butternut', videoUrl: 'https://youtu.be/z2JFnUSi9sE', note: 'With corn on the cob and green sauté' }
    ],
    dessert: [
      { name: 'Mashed Sweet Potato with Berries', note: 'Optional — or one or two dates. Skip if you can.' }
    ]
  },
  3: {
    breakfast: [
      { name: 'Beauty Oatmeal', recipe: 'beauty-oatmeal', note: 'Same options as Day 1' },
      { name: 'Sweet Potato Breakfast Bowl', recipe: 'sweet-potato-breakfast-bowl' },
      { name: 'Savory Breakfast Hash', recipe: 'savory-breakfast-hash' }
    ],
    lunch: [
      { name: 'Weight Loss Soup', recipe: 'weight-loss-soup', note: 'Always start with soup or salad' },
      { name: 'Basic Delicious Salad', recipe: 'basic-delicious-salad' },
      { name: 'Leftovers from Day 1 & 2' },
      { name: 'Rice & Lentils Sonatina', ref: 'LYHL p.146' }
    ],
    dinner: [
      { name: 'Weight Loss Soup', recipe: 'weight-loss-soup', note: 'Pre-load with soup, then:' },
      { name: 'Anti-Aging Salad with Citrus Avocado Dressing', recipe: 'anti-aging-salad' }
    ]
  },
  4: {
    breakfast: [
      { name: 'Beauty Oatmeal', recipe: 'beauty-oatmeal', note: 'Same options as Day 1' },
      { name: 'Sweet Potato Breakfast Bowl', recipe: 'sweet-potato-breakfast-bowl' },
      { name: 'Savory Breakfast Hash', recipe: 'savory-breakfast-hash' },
      { name: 'Quinoa Bowl', ref: 'LYHL p.45' }
    ],
    lunch: [
      { name: 'Glow-Up Bean & Kale Soup', recipe: 'glow-up-bean-kale-soup', note: 'With roasted veggies' }
    ],
    dinner: [
      { name: 'Basic Delicious Salad', recipe: 'basic-delicious-salad', note: 'Salad or WLS first' },
      { name: 'Weight Loss Soup', recipe: 'weight-loss-soup' },
      { name: 'Leftovers, or Black Bean & Corn Salad', ref: 'LYHL p.68' }
    ]
  },
  5: {
    note: '🥦 <strong>VEGGIE DAY</strong> — starchy &amp; non-starchy vegetables. <strong>No grains, beans, or legumes today.</strong> Potatoes &amp; sweet potatoes are OK. Veggies can be raw, lightly steamed, sautéed, or baked. Use salsa (salt-free), tomato sauce, or a no-oil dip.',
    breakfast: [
      { name: 'Cruciferous Crunch', note: 'Shredded kale, brussels sprouts, broccoli, green & red cabbage — raw, steamed, sautéed, or baked' }
    ],
    lunch: [
      { name: 'Garlic-Lemon Kale & Edamame Sauté', recipe: 'garlic-lemon-kale-edamame' },
      { name: 'Roasted Vegetable Platter with Creamy Cauliflower Garlic Sauce', note: 'Discussed in session' }
    ],
    dinner: [
      { name: 'Giant Warm Garden Skillet', note: 'Discussed in session' },
      { name: 'Roasted Vegetable Platter with Creamy Cauliflower Garlic Sauce' }
    ]
  },
  6: {
    note: '🍓 <strong>NON-STARCHY VEGGIES & FRUIT (80/20)</strong> — no starch today. Steamed, raw, or lightly baked. If you’re sugar-sensitive, go easy on fruit. That night, try <strong>intermittent fasting</strong>: a 14–16 hour fast (no more than 16), mostly during sleep. Unlimited snacks are discussed in session.',
    breakfast: [
      { name: 'Sunrise Fruit Bowl', note: 'Discussed in session' }
    ],
    lunch: [
      { name: 'Giant Rainbow Crunch Salad', note: 'Discussed in session' }
    ],
    dinner: [
      { name: 'Warm Garden Vegetable Soup', note: 'Non-starchy veggies + spices + water or salt-free broth' }
    ]
  },
  7: {
    note: '⏰ <strong>Break your fast gently.</strong> Delay breakfast so your fast is as close to 14–16 hours as possible. If you can, do some light exercise before you break the fast.',
    lunch: [
      { name: 'Baked Polenta with Tomato Sauce', recipe: 'baked-polenta', ref: 'LYHL pp.10–11', videoUrl: 'https://youtu.be/afD_xq1B5uY' },
      { name: 'Sweet Potato and Pineapple Pie', ref: 'LYHL p.164' },
      { name: "Katherine's Lentil Veggie Stew", recipe: 'lentil-veggie-stew', videoUrl: 'https://vimeo.com/946821836/1427192486' }
    ]
  }
};

// Daily essentials checklist (same every day) — the program rules.
const DAILY_ESSENTIALS = [
  { id: 'water', text: 'Start the day with 2 cups of warm, purified water (lemon optional)' },
  { id: 'greens', text: 'Eat 6 servings of greens (⅓ cup cooked each), lightly steamed or sautéed' },
  { id: 'preload', text: 'Pre-load with Weight Loss Soup or a big no-starch salad before your main dish' },
  { id: 'no-snack', text: 'No snacking between meals — eat enough starch to stay full' },
  { id: 'journal', text: 'Keep a food journal: what you ate + how you felt' },
  { id: 'stop-early', text: 'Stop eating at least 3–4 hours before bed' },
  { id: 'no-oil-salt', text: 'No oil, flour, added sugar, or salt' },
  { id: 'no-caffeine', text: 'No caffeine or alcohol' },
  { id: 'no-animal', text: 'No animal foods (incl. dairy)' },
  { id: 'limit-nuts', text: 'Refrain from / limit nuts, seeds & nut butters' }
];

// Prep tasks. Day 0 = the prep day before Day 1 (Tue, July 7).
const PREP_TASKS = {
  0: [
    'Watch the Orientation Session replay and keep the daily schedule handy',
    'Weigh yourself (morning) and record waist, blood pressure & cholesterol if possible',
    'Make a big pot of Weight Loss Soup (WLS)',
    'Cook beans (different types) or buy canned — sodium-free if possible',
    'Steam or sauté greens (brussels sprouts, bok choy, napa cabbage, broccoli, cauliflower, beets, asparagus)',
    'Roast sweet potatoes and veggies of your choice',
    'Prepare or buy oil-free hummus',
    'Prepare sauces and salad dressings',
    'Plan a week with no eating out or non-compliant events'
  ],
  1: [
    'Check your email for the ZOOM link (check Spam/Promotions too) — same link every day',
    'Have compliant food ready so you never get caught hungry'
  ],
  6: [
    'Plan tonight’s 14–16 hour intermittent fast (mostly during sleep)'
  ],
  7: [
    'Record your ending weight (and waist / BP / cholesterol if you measured them at the start)',
    'Reflect on the week — which meals and habits will you keep?'
  ]
};

// Recipes transcribed from the program PDFs. Categories: soup, salad, main, snack.
const RECIPES = {
  'weight-loss-soup': {
    name: 'Weight Loss Soup (WLS)',
    category: 'soup',
    serves: '4 (about 65 cal/serving)',
    ingredients: [
      '1 medium yellow onion, chopped',
      '1 leek, cut into thin slices',
      '2 large celery stalks, chopped',
      '1 zucchini (green or yellow), cubed',
      '3.5 oz (½ cup) Brussels sprouts, cut in half — optional',
      '1 medium carrot, grated or sliced',
      '1 red bell pepper, seeded, chopped in large chunks',
      '1 bunch fresh herbs (basil, parsley, oregano), chopped',
      '2 tomatoes (no skin, no seeds), cubed',
      '6 cups sodium-free vegetable broth (no oil) or just water'
    ],
    directions: 'Optional: bring the broth to a boil, add the onion, leek and celery, and cook 10 minutes.\nAdd the remaining ingredients and cook until the carrot is tender.\nOr skip the optional step and simply place all ingredients in the pot and cook about 30 minutes, until the carrots are soft.\nServe hot with a sprinkle of pepper or smoked paprika (and salt only if you must).',
    tip: 'Add a handful of chopped greens (spinach, kale, or Swiss chard) to the bottom of the bowl, then pour the soup over. Mix well and let the greens soften.'
  },
  'basic-delicious-salad': {
    name: "Gustavo's Basic Delicious Salad",
    category: 'salad',
    serves: 'As much as you like',
    ingredients: [
      'Greens: 2–3 types of lettuce, arugula, baby spinach',
      'Green & red cabbage, finely shredded',
      'Cherry tomatoes (or any tomato), chopped',
      'Red onion (or yellow/white), very thinly sliced',
      'Cucumbers, sliced or chopped',
      'Carrots, finely shredded',
      'Beets, raw and shredded (optional)',
      'One fruit for a touch of sweetness: berries, pineapple, or mango'
    ],
    directions: 'Use as many colorful ingredients as you like — the more colorful, the better!\nCombine the greens, vegetables, and one fruit in a large bowl and toss.\nDress simply and enjoy before your main meal to increase fullness.',
    sauce: 'Dressing options — keep it simple: (1) fresh lemon or lime juice; (2) a delicious balsamic vinegar dressing; (3) any healthy dressing from "Live Your Healthiest Life."',
    tip: 'Include a variety of leafy greens — especially dark greens and cruciferous veggies (arugula, cabbage, spinach) — to support nitric oxide production and cardiovascular health.'
  },
  'spirulina-energy-bites': {
    name: 'Spirulina Energy Bites',
    category: 'snack',
    serves: 'Makes about 12 small balls',
    ingredients: [
      '1 cup date paste (or soak pitted Medjool dates in warm water 10 min)',
      '1 cup rolled oats (gluten-free if preferred)',
      '2 Tbsp spirulina powder',
      '1 Tbsp unsweetened cacao powder',
      '2 Tbsp chia seeds',
      'A pinch of salt',
      '2–3 Tbsp water (adjust as needed)'
    ],
    directions: 'In a food processor, blend the dates until they form a sticky paste. (If using date paste, place it in the processor with the remaining ingredients.)\nAdd the oats, spirulina powder, cocoa powder, chia seeds and a pinch of salt. Process until combined.\nIf the mixture feels too dry, add water a tablespoon at a time until it holds together when pressed.\nScoop out small portions and roll into bite-sized balls.\nRefrigerate at least 30 minutes before enjoying.',
    tip: 'These are a dessert option, but not weight-loss promoting — enjoy in moderation, or skip them this week if losing weight is your goal.'
  },
  'anti-aging-salad': {
    name: 'Anti-Aging Salad with Citrus Avocado Dressing',
    category: 'salad',
    serves: 'Makes about 8 cups',
    ingredients: [
      '1 cup cooked quinoa',
      '1½ cups (15 oz) black beans, rinsed & drained',
      '1½ cups (15 oz) chickpeas, rinsed & drained',
      '1 red bell pepper, diced',
      '1 cup cherry tomatoes, halved',
      '1 small red onion, finely diced',
      '4 cups fresh spinach, greens, or arugula',
      'Optional: chopped fresh cilantro'
    ],
    directions: 'In a large bowl, combine the cooked quinoa, black beans, chickpeas, diced bell pepper, cherry tomatoes, red onion, and spinach or arugula. Toss gently so the ingredients are evenly mixed.\nMake the dressing (below), then pour it over the salad and toss gently until everything is well coated. Taste and adjust seasoning.\nEnjoy immediately, or chill 30 minutes to let the flavors meld.',
    sauce: 'Citrus Avocado Dressing: 1 ripe avocado, juice of 1 lemon, juice of 1 orange, 1 small garlic clove (minced), salt & pepper to taste, ~½ tsp (3 mL) ground cumin, water as needed. In a blender (or mash with a fork), blend the avocado smooth, then add the remaining ingredients and blend until creamy and uniform. Thin with a little water if needed.'
  },
  'glow-up-bean-kale-soup': {
    name: 'Glow-Up Bean & Kale Soup',
    category: 'soup',
    serves: 'Makes 16–20 cups',
    ingredients: [
      '4 cloves garlic, minced',
      '2 large onions, chopped',
      '4 carrots, diced',
      '4 celery stalks, diced',
      '1 Tbsp freshly grated ginger',
      '1 tsp turmeric powder',
      '30 oz diced tomatoes',
      '2 cups low-sodium vegetable broth',
      '4–6 cups water',
      '3 cups cannellini beans (two 15 oz cans, rinsed & drained)',
      '1 large bunch kale (roughly chopped, stems removed)',
      '3 cups cooked barley, brown rice, or quinoa',
      'Juice of 1 lemon',
      'Salt & pepper to taste',
      '1 bunch fresh parsley, chopped'
    ],
    directions: 'In a 5-quart stockpot, cook the minced garlic and chopped onions over medium heat 3–5 minutes, until the onions are translucent.\nAdd the carrots, celery, ginger and turmeric and sauté 3–4 minutes.\nAdd the diced tomatoes, vegetable broth, water, beans and grains. Cover and bring to a low simmer. (Add salsa or smoked paprika now if you like.)\nReduce heat to medium-low and cook 20–25 minutes, until vegetables are tender and grains fully cooked.\nRemove from heat. Stir in the kale and let it wilt into the soup about 5 minutes.\nJust before serving, stir in the lemon juice and/or apple cider vinegar.\nGarnish with fresh parsley.',
    sauce: 'Variations: add 1 cup salsa for spice, 1 tsp smoked paprika, or 1–2 Tbsp apple cider vinegar.',
    tip: 'Freeze any leftover soup to thaw and reheat on a day you don’t want to cook!'
  },
  'garlic-lemon-kale-edamame': {
    name: 'Garlic-Lemon Kale & Edamame Sauté',
    category: 'main',
    serves: 'Makes 4–5 cups',
    ingredients: [
      '1 large bunch kale (roughly chopped, stems removed)',
      '1 cup edamame (shelled)',
      '3 cloves garlic, thinly sliced',
      'Juice of 1 lemon',
      'Salt & pepper to taste',
      'Optional: pinch of red pepper flakes'
    ],
    directions: 'In a large skillet, sauté the garlic slices for 1 minute. Add a small amount of water or broth if needed to prevent sticking.\nAdd the chopped kale and edamame, cover, and cook over medium heat 5–7 minutes until the kale is tender. Stir often.\nDrizzle lemon juice over the mixture and season with salt & pepper. Add red pepper flakes for extra spice!'
  },
  'beauty-oatmeal': {
    name: 'Beauty Oatmeal',
    category: 'breakfast',
    serves: '1',
    ingredients: [
      '½ cup old-fashioned oats',
      '1 cup unsweetened soy milk (or water)',
      '1 Tbsp ground flaxseed',
      '1 Tbsp chia seeds',
      '½–1 cup blueberries',
      '½ cup strawberries or raspberries',
      '1 kiwi or 1 orange, peeled and chopped',
      '¼ tsp cinnamon',
      'Optional variation: mango instead of berries; peach instead of kiwi'
    ],
    directions: 'In a small saucepan, combine the oats and soy milk (or water). Bring to a gentle boil, then reduce the heat and simmer 4–5 minutes, stirring occasionally.\nRemove from the heat and stir in the flaxseed, chia seeds, and cinnamon.\nPour into a bowl and top with all the fruit.',
    tip: 'From the demos: batch-cook a larger pot at the start of the week (double, triple, even quadruple it) so a compliant breakfast is always ready — each morning reheat a serving with a splash of soy milk or water and fresh fruit. Sweeten with whole-food chopped dates instead of maple syrup (keeps the fiber and water), pile on antioxidant-rich berries, stir in the ground flaxseed, and sprinkle cinnamon; skip added nuts to keep fat low. Tangy variation — \'lemon oatmeal\': cook the oats in water with 1 Tbsp lemon zest, a few Tbsp lemon juice, and chopped dates. Covers fiber, omega-3s, vitamin C, carotenoids, and soy isoflavones.'
  },
  'sweet-potato-breakfast-bowl': {
    name: 'Sweet Potato Breakfast Bowl',
    category: 'breakfast',
    serves: '1',
    ingredients: [
      '½ cup old-fashioned oats',
      '1 medium baked sweet potato',
      '2 cups fresh spinach or chopped kale',
      '½ cup shelled edamame',
      'Juice of ½ lemon',
      'Freshly ground black pepper',
      '1 Tbsp nutritional yeast (optional)'
    ],
    directions: 'Bake several sweet potatoes at the start of the week at 400°F (200°C) for 45–60 minutes, until tender. Refrigerate until needed.\nReheat one sweet potato in the oven, steamer, or microwave.\nWhile the potato heats, place the spinach (or kale) in a nonstick skillet with 2–3 Tbsp water. Cook over medium heat 2–3 minutes, stirring occasionally.\nAdd the edamame and cook another 2 minutes, just until heated through.\nSplit the sweet potato open and gently mash the inside with a fork.\nSpoon the greens and edamame over the potato.\nSprinkle with nutritional yeast if using, and finish with fresh lemon juice and black pepper.',
    tip: 'For variety, substitute broccoli, asparagus, Brussels sprouts, or Swiss chard for the spinach or kale.'
  },
  'savory-breakfast-hash': {
    name: 'Savory Breakfast Hash',
    category: 'breakfast',
    serves: '2',
    ingredients: [
      '½ cup old-fashioned oats',
      '3 cups cooked Yukon Gold or red potatoes, diced',
      '1 small onion, diced',
      '8 oz mushrooms, sliced',
      '1 red bell pepper, diced',
      '2 cups fresh spinach',
      '1 cup broccoli florets, chopped into bite-sized pieces',
      '2 cloves garlic, minced',
      '½ tsp smoked paprika',
      'Freshly ground black pepper',
      'Juice of ½ lemon'
    ],
    directions: 'Heat a large nonstick skillet over medium heat. Add 2–3 Tbsp water and the onion with mushrooms. Cook about 5 minutes, stirring occasionally, until softened.\nStir in the garlic, bell pepper, broccoli, smoked paprika, and black pepper. Add another splash of water if needed, cover, and cook 4–5 minutes, until the broccoli is crisp-tender.\nAdd the cooked potatoes and stir gently until heated through, about 3–4 minutes.\nFold in the spinach and cook just until wilted.\nRemove from the heat and squeeze fresh lemon juice over the hash before serving.',
    tip: 'Cook a large batch of potatoes at the start of the week — this breakfast comes together in about 10 minutes when the potatoes are already cooked.'
  },
  'the-glow-bowl': {
    name: 'The Glow Bowl',
    category: 'main',
    serves: '4',
    ingredients: [
      '2 cups cooked quinoa',
      '2 cups broccoli florets',
      '1 red bell pepper, sliced',
      '2 cups chopped kale',
      '1 cup shredded purple cabbage',
      '1½ cups cooked green or brown lentils',
      'Optional garnishes: cilantro, green onions, sesame seeds'
    ],
    directions: 'Cook the quinoa according to package directions.\nSteam the broccoli 3–4 minutes, until bright green and still crisp.\nPlace the kale in a large bowl, add 1 Tbsp water, and massage about 1 minute until softened.\nWarm the lentils.\nBlend all dressing ingredients until smooth.\nArrange everything in large bowls: quinoa, kale, broccoli, cabbage, peppers, lentils.\nDrizzle with Citrus Glow Dressing.\nTop with cilantro and green onions.',
    sauce: 'Citrus Glow Dressing: juice of 1 orange, juice of 1 lime, 1 Tbsp white miso, 1 garlic clove, 1 tsp grated fresh ginger, 2 Tbsp water, fresh black pepper. Blend until smooth.'
  },
  'beauty-stir-fry': {
    name: 'Beauty Stir Fry',
    category: 'main',
    serves: '4',
    ingredients: [
      '2 cups broccoli',
      '2 cups cauliflower florets',
      '2 carrots, sliced',
      '1 red bell pepper',
      '1½ cups shelled edamame',
      '3 cloves garlic',
      '1 Tbsp grated ginger',
      '3 Tbsp low-sodium vegetable broth',
      'Juice of 1 lime',
      'Serve over brown rice or quinoa'
    ],
    directions: 'Heat a large skillet over medium heat. Add the vegetable broth, garlic, and ginger and cook 2 minutes.\nAdd the carrots and cook 3 minutes.\nAdd the broccoli and cauliflower and cook 4 minutes.\nAdd the peppers and edamame and cook another 3–4 minutes.\nSqueeze fresh lime juice over everything.\nServe over brown rice or quinoa.',
    tip: 'Sprinkle with chopped cilantro.'
  },

  // --- Recipes reconstructed from video transcripts (see transcripts/ folder) ---
  'green-saute': {
    name: 'Green Sauté',
    category: 'main',
    serves: '2–4',
    ingredients: [
      '1 medium onion, cut into half-moons or chopped',
      '4–6 garlic cloves, chopped',
      '1–2 cups mushrooms, sliced (optional)',
      '1 carrot, cut into matchsticks (optional)',
      '6–7 cups collard, kale, or chard, torn or chopped',
      'Water or low-sodium vegetable broth, for water-sautéing',
      '1 tsp dried oregano',
      '½ tsp smoked paprika',
      'Garlic powder, cayenne, or a salt-free seasoning blend, to taste'
    ],
    directions: 'Heat a non-stick or stainless pan over medium to medium-high heat.\nAdd the onion (and carrot, if using) and dry-sauté uncovered, adding 1 Tbsp water at a time only when it starts to stick, until softened and lightly browned, 8–10 minutes.\nAdd the mushrooms, if using, and cook a few minutes more.\nStir in the garlic and cook 1 minute until fragrant.\nDeglaze with a splash of water to lift the browned bits into the vegetables.\nPile in the greens; they reduce a lot, so add in batches as they wilt.\nWater-sauté 3–5 minutes for tender-crisp greens, or add a little more water, cover, and simmer 20–25 minutes for softer collards.\nSeason with oregano, smoked paprika, and any salt-free blend to taste, and serve.',
    tip: 'Change the spice profile each time (Italian, Mexican, Indian, Asian) to keep daily greens interesting. Great over baked potato, rice, quinoa, or stirred into beans.'
  },
  'burrito-bowl': {
    name: 'Burrito Bowl',
    category: 'main',
    serves: '4',
    ingredients: [
      '2 cups cooked brown rice',
      '2 Tbsp chopped fresh cilantro',
      'Juice of 1 lime',
      '2 large onions, sliced',
      '2 green bell peppers, sliced lengthwise',
      '2 red bell peppers, sliced lengthwise',
      '2 yellow (or orange) bell peppers, sliced lengthwise',
      '3–4 large mushrooms, sliced (optional)',
      '2 Tbsp salt-free fajita seasoning',
      '1 Tbsp smoked paprika',
      '1 tsp garlic powder',
      '1 tsp onion powder',
      '1 jalapeño, chopped (optional, for heat)',
      '1½ cups cooked beans (black or pinto), drained and rinsed',
      '2 cups shredded lettuce',
      '2 tomatoes, chopped',
      '1 cup corn kernels',
      '1 cup salsa (oil- and salt-free)'
    ],
    directions: 'Stir the cilantro and lime juice into the warm brown rice; set aside.\nAdd the sliced onions and bell peppers to a large nonstick pan (no oil, no water — the vegetables release their own liquid).\nCover and cook over medium heat until the peppers soften and the pan fills with liquid, stirring occasionally.\nStir in the fajita seasoning, smoked paprika, garlic powder, onion powder, and jalapeño if using.\nAdd the mushrooms, cover, and cook until the vegetables reach your desired tenderness, 20–30 minutes total, letting excess water evaporate so the flavors intensify. Taste and adjust seasoning.\nBuild each bowl: cilantro-lime rice, then beans, shredded lettuce, chopped tomato, and corn.\nTop with a generous scoop of the fajita mix and finish with salsa.',
    tip: 'The fajita mix is versatile — pile it on a baked potato or fold into a warm corn tortilla. (The original bowl-assembly video is no longer available; the fajita mix comes from the demos.)'
  },
  'mashed-potatoes-butternut': {
    name: 'Mashed Potatoes with Butternut Squash',
    category: 'main',
    serves: '4',
    ingredients: [
      '2 large potatoes, peeled (optional) and cut into chunks',
      '1 cup butternut squash, cut into chunks',
      '3–4 cloves garlic',
      '½ tsp onion powder',
      '½–1 tsp smoked paprika',
      '1 tsp dried oregano',
      'Pinch of nutmeg',
      '¼ tsp black pepper',
      'Reserved cooking water (or plant milk), as needed',
      'Steamed greens, to serve (broccoli or garlic-sautéed spinach)'
    ],
    directions: 'Cut potatoes and butternut squash into small, even chunks and add the garlic cloves.\nSteam until fork-tender, or pressure cook about 11 minutes with just enough water to build pressure.\nDrain, reserving the cooking water in case extra moisture is needed.\nMash until creamy, adding a little reserved cooking water or plant milk only if too dry.\nStir in onion powder, smoked paprika, oregano, nutmeg, and black pepper; taste and adjust.\nServe with steamed broccoli or garlic-sautéed spinach on the side.',
    tip: 'The butternut squash adds a hint of sweetness and creaminess, so no butter, milk, or oil is needed.'
  },
  'baked-polenta': {
    name: 'Baked Polenta with Tomato Sauce',
    category: 'main',
    serves: '4–6',
    ingredients: [
      '3 cups dry polenta (real coarse polenta, not cornmeal or the pre-cooked tube)',
      '9 cups water (3 cups water per cup of dry polenta)',
      '1 Tbsp Italian seasoning (or dried oregano)',
      '1 tsp smoked paprika',
      '1 tsp each onion powder and garlic powder',
      'Green layer: 3 bunches Swiss chard (or spinach/kale), 1–2 onions, 4–6 garlic cloves',
      'Mushroom-onion layer: 5 large mushrooms sliced, 5–6 onions (sub eggplant or red bell pepper if avoiding mushrooms)',
      'Nutritional yeast, optional, for a cheesy flavor',
      'Sliced black olives, optional garnish'
    ],
    directions: 'Bring 9 cups water to a boil in a large pot, then stir in the Italian seasoning, smoked paprika, onion powder, and garlic powder.\nTurn heat to low and gradually sprinkle in the 3 cups polenta while whisking constantly to prevent lumps; stir 5–6 minutes until thick and creamy. Thin with a splash of hot water if too stiff.\nWater-sauté the mushroom-onion layer: cook onions and mushrooms in a nonstick pan, adding 1–2 Tbsp water whenever they stick, until soft and caramelized (5–6 min).\nMake the green layer: sauté onion, then add garlic and chopped greens; cook until well wilted and reduced.\nAssemble in a baking dish: a thin layer of tomato sauce, then a ½-inch layer of polenta.\nAdd the mushroom-onion layer (sprinkle with nutritional yeast if using), then another thin layer of polenta, then a layer of tomato sauce.\nTop with the green layer and a generous final layer of tomato sauce.\nBake uncovered at 375–400°F for 40–60 minutes, until bubbling, browned, and crisp at the edges.\nLet cool 20–30 minutes so it sets and can be cut into layered pieces. Garnish with black olives if desired.',
    sauce: 'Tomato sauce: water-sauté 1 chopped onion and garlic (with optional chopped bell pepper and mushrooms) until soft, adding a Tbsp of water as needed instead of oil. Stir in about 2–3 cans no-salt-added diced or fire-roasted tomatoes plus 2 cans no-salt-added tomato sauce. Season with thyme, oregano (about 1 Tbsp), basil, smoked paprika, onion powder, and garlic powder; simmer until flavorful, keeping it a bit chunky. Makes extra — freeze leftovers.',
    tip: 'Use real dry polenta, not the tube — freshly cooked polenta gives the creamy inside and crispy top. Keep the fillings simple so the corn flavor stays the star.'
  },
  'lentil-veggie-stew': {
    name: 'Katherine\'s Lentil Veggie Stew',
    category: 'soup',
    serves: '4–6',
    ingredients: [
      '3 cloves garlic, minced',
      '1 (15 oz) can diced tomatoes, no salt added (about 1½–2 cups)',
      '1 cup mild salsa (no oil, no salt, no added sugar)',
      '3–4 carrots, sliced into discs',
      '2–3 stalks celery, chopped',
      '1–1½ cups white or baby bella mushrooms, sliced',
      '1½ cups red (orange) lentils, rinsed',
      '1 large yellow onion, coarsely chopped',
      '1–2 Tbsp dried oregano',
      '4–5 cups water or no-salt vegetable broth'
    ],
    directions: 'Mince the garlic and set aside, exposed to air, for 5–10 minutes.\nIn a 3-quart (or larger) pot, combine diced tomatoes, salsa, carrots, celery, mushrooms, lentils, onion, and oregano.\nStir in the garlic and enough water or broth to cover everything.\nGive one stir, cover, and bring to a very low boil over medium-high heat.\nReduce to low or medium-low and simmer, covered, until the red lentils dissolve and thicken the stew, about 25–30 minutes.\nStir, taste, and serve.',
    tip: 'Red lentils break down as they cook, creating a naturally thick, hearty base. Doubles and freezes well — do not salt before freezing.'
  },
  'one-minute-salsa': {
    name: 'One-Minute Salsa',
    category: 'basics',
    serves: 'Makes about 1 cup',
    ingredients: [
      '1 can (14.5 oz) salt-free fire-roasted tomatoes',
      '½ red onion, roughly chopped',
      '2–3 cloves garlic',
      '½ jalapeño, seeds removed (leave seeds in for more heat)',
      '1 bunch cilantro',
      'Juice of 1 lime (add more to taste)'
    ],
    directions: 'Add tomatoes, onion, garlic, jalapeño, cilantro, and lime juice to a food processor.\nPulse, stopping to scrape down the sides, until you reach your desired texture.\nStop while still chunky, or process longer for a smoother salsa.',
    tip: 'Double it if you want extra — it goes fast. Jalapeño heat varies, so taste and adjust.'
  },
  'roasted-veggies': {
    name: 'Oil-Free Roasted Vegetables',
    category: 'basics',
    serves: 'varies',
    ingredients: [
      'Any mix of veggies, e.g. cauliflower, Brussels sprouts, zucchini, onion, whole garlic cloves, red bell pepper, tomatoes',
      'Optional seasonings: herbs, spices, or a splash of vegetable broth or water',
      'For serving (optional): balsamic vinegar, or compliant ketchup or mustard'
    ],
    directions: 'Preheat oven to 400–425°F.\nLightly steam denser veggies (cauliflower, Brussels sprouts) just until slightly soft and still moist — a few minutes; do not fully cook.\nLeave tender veggies (zucchini, onion, garlic, bell pepper, tomatoes) raw.\nCut everything into similar-size pieces so they cook evenly.\nLine baking sheets with parchment paper — no oil needed. Keeping the veggies moist plus the parchment is what makes them crisp.\nSpread veggies in a single layer; add herbs or spices now, and a splash of water or vegetable broth for extra moisture.\nRoast about 1 hour, until crisp. Pull earlier for softer texture, longer for crispier and drier.\nServe warm; season at the table with balsamic vinegar, compliant ketchup, or mustard if desired.',
    tip: 'This is a method, not a fixed recipe — roast whatever you have on hand. Steam the dense ones first so they stay moist, and roast the watery ones raw. Batch-roast enough for several meals.'
  }
};

// Food guide / quick reference. Built from the program rules + the
// "Beauty & The Feast" educational booklet. ok:true = good/do, ok:false = avoid.
const FOOD_GUIDE = [
  {
    title: 'This Week: Foods to Avoid',
    items: [
      { ok: false, text: 'Oil (all added oils)' },
      { ok: false, text: 'Flour and refined/processed grains' },
      { ok: false, text: 'Processed sugar (whole fruit is OK)' },
      { ok: false, text: 'Salt' },
      { ok: false, text: 'Alcohol' },
      { ok: false, text: 'Caffeine' },
      { ok: false, text: 'Nuts, seeds & nut butters (refrain or limit — very calorie-dense)' },
      { ok: false, text: 'All animal foods, including dairy' }
    ]
  },
  {
    title: 'The Program Rules',
    items: [
      { ok: true, text: 'Eat only when hungry (usually 3 times/day)' },
      { ok: true, text: 'Refrain from eating while distracted (computer, car, TV)' },
      { ok: true, text: 'Stop eating at least 3–4 hours before bed' },
      { ok: true, text: 'Keep compliant food available at all times' },
      { ok: true, text: 'This week: no eating out or non-compliant events' },
      { ok: true, text: 'Pre-load with Weight Loss Soup or a big salad before the starchy main' },
      { ok: true, text: 'Start each day with 2 cups of warm water (lemon optional)' }
    ]
  },
  {
    title: 'Aim for 6 Servings of Greens (Dr. Esselstyn)',
    items: [
      { ok: true, text: 'Spinach, Kale, Swiss Chard' },
      { ok: true, text: 'Broccoli, Cauliflower' },
      { ok: true, text: 'Beet Greens, Brussels Sprouts' },
      { ok: true, text: 'Arugula, Asparagus' },
      { ok: true, text: 'Bok Choy, Napa Cabbage' },
      { ok: true, text: 'Collard Greens, Turnip Greens' },
      { ok: true, text: 'Parsley, Cilantro' },
      { ok: true, text: 'A serving = ⅓ cup cooked, lightly steamed or sautéed' }
    ]
  },
  {
    title: 'Antioxidants that Protect Skin',
    items: [
      { ok: true, text: 'Vitamin A / carotenoids: carrots, sweet potatoes, pumpkin, mangos, leafy greens' },
      { ok: true, text: 'Vitamin C: citrus, berries, bell peppers, broccoli, Brussels sprouts, kiwi (key for collagen)' },
      { ok: true, text: 'Vitamin E: avocados, olives (and nuts/seeds — limited this week)' },
      { ok: true, text: 'Sulforaphane: broccoli (esp. sprouts), cauliflower, kale, cabbage, Brussels sprouts' },
      { ok: true, text: 'Isoflavones: soy products, tofu, tempeh, edamame, miso' }
    ]
  },
  {
    title: 'Nutrients that Rebuild Collagen',
    items: [
      { ok: true, text: 'Vitamin C — essential for collagen synthesis (citrus, berries, peppers, broccoli)' },
      { ok: true, text: 'Lysine — strengthens collagen fibers (beans, lentils, soy, quinoa)' },
      { ok: true, text: 'Manganese — activates collagen enzymes (whole grains, leafy greens, pineapple)' },
      { ok: true, text: 'Vitamin B12 — cell turnover (supplement if plant-based or over 50)' },
      { ok: true, text: 'Adequate protein — beans, lentils, tofu, tempeh' },
      { ok: true, text: 'Healthy fats / omega-3s — avocados, olives, spirulina (nuts/seeds limited this week)' }
    ]
  },
  {
    title: 'What Accelerates Skin Aging (Free Radicals)',
    items: [
      { ok: false, text: 'Excess sun exposure' },
      { ok: false, text: 'Smoking' },
      { ok: false, text: 'Alcohol' },
      { ok: false, text: 'Grilled & fried meats (PAHs) and processed meats' },
      { ok: false, text: 'Ultra-processed foods & processed sugars' },
      { ok: false, text: 'High-fat diets (saturated & trans fats)' },
      { ok: false, text: 'Chemicals, pollutants & pesticides' }
    ]
  },
  {
    title: 'Daily Strategies for Youthful Skin',
    items: [
      { ok: true, text: 'Eat the rainbow — diverse, colorful fruits & vegetables daily' },
      { ok: true, text: 'Choose whole foods over processed foods & supplements' },
      { ok: true, text: 'Boost fiber (aim for 40+ g/day) — beans are a fiber powerhouse (~14g/cup)' },
      { ok: true, text: 'Stay hydrated — 8–10 cups of water plus water-rich foods' },
      { ok: true, text: 'Mind cooking methods — avoid frying & high heat' },
      { ok: true, text: 'Make small, consistent changes for lasting benefits' }
    ]
  }
];

// Shopping list — DERIVED from the 6 provided recipes + the prep tasks.
// NOTE: There is no official shopping-list PDF for this program. If one
// becomes available, replace/augment the items below. `trip` is unused here
// (no day-range sub-filter), but kept 'all' for shape-compatibility.
const SHOPPING = {
  groceries: {
    'Fresh Produce': [
      { amount: '1', item: 'Yellow onion + 2 large onions', purpose: 'Weight Loss Soup, Bean & Kale Soup', trip: 'all' },
      { amount: '1', item: 'Leek', purpose: 'Weight Loss Soup', trip: 'all' },
      { amount: '1 bunch', item: 'Celery', purpose: 'Soups', trip: 'all' },
      { amount: '1', item: 'Zucchini', purpose: 'Weight Loss Soup', trip: 'all' },
      { amount: '1 small container', item: 'Brussels sprouts', purpose: 'Soup, Veggie Day', trip: 'all' },
      { amount: '5–6', item: 'Carrots', purpose: 'Soups', trip: 'all' },
      { amount: '2', item: 'Red bell peppers', purpose: 'Soup, Anti-Aging Salad', trip: 'all' },
      { amount: 'several', item: 'Tomatoes + 1 pint cherry tomatoes', purpose: 'Soup, Salads', trip: 'all' },
      { amount: '2 bunches', item: 'Kale', purpose: 'Bean & Kale Soup, Garlic-Lemon Sauté', trip: 'all' },
      { amount: '2 heads', item: 'Garlic', purpose: 'Soups, Sauté, Dressing', trip: 'all' },
      { amount: '1 knob', item: 'Fresh ginger', purpose: 'Bean & Kale Soup', trip: 'all' },
      { amount: 'assorted', item: 'Lettuce, arugula, baby spinach', purpose: 'Salads, greens', trip: 'all' },
      { amount: '1 each', item: 'Green & red cabbage', purpose: 'Basic Salad, Veggie Day', trip: 'all' },
      { amount: '2', item: 'Red onions', purpose: 'Salads', trip: 'all' },
      { amount: '2', item: 'Cucumbers', purpose: 'Basic Salad', trip: 'all' },
      { amount: '1 bunch', item: 'Beets', purpose: 'Basic Salad (shredded)', trip: 'all' },
      { amount: '3–4', item: 'Lemons', purpose: 'Soups, Sauté, Dressing, water', trip: 'all' },
      { amount: '1', item: 'Orange', purpose: 'Citrus Avocado Dressing', trip: 'all' },
      { amount: '1', item: 'Ripe avocado', purpose: 'Citrus Avocado Dressing', trip: 'all' },
      { amount: '4–5', item: 'Sweet potatoes', purpose: 'Roast ahead, Veggie Day', trip: 'all' },
      { amount: '1–2 heads', item: 'Broccoli & cauliflower', purpose: 'Greens, Veggie Day', trip: 'all' },
      { amount: 'assorted', item: 'Bok choy, napa cabbage, asparagus', purpose: 'Greens', trip: 'all' },
      { amount: '2 bunches', item: 'Fresh herbs (basil, parsley, oregano, cilantro)', purpose: 'Soups, Salads', trip: 'all' },
      { amount: 'to taste', item: 'Fruit (berries, pineapple, mango)', purpose: 'Salads, fruit day', trip: 'all' },
      { amount: '1–2 pints', item: 'Blueberries + strawberries/raspberries', purpose: 'Beauty Oatmeal', trip: 'all' },
      { amount: '3–4', item: 'Kiwi (or oranges)', purpose: 'Beauty Oatmeal', trip: 'all' },
      { amount: '2–3 lbs', item: 'Yukon Gold or red potatoes', purpose: 'Savory Breakfast Hash', trip: 'all' },
      { amount: '8 oz', item: 'Mushrooms', purpose: 'Savory Breakfast Hash', trip: 'all' },
      { amount: '1', item: 'Purple cabbage', purpose: 'The Glow Bowl', trip: 'all' },
      { amount: '1 bunch', item: 'Green onions', purpose: 'The Glow Bowl garnish', trip: 'all' },
      { amount: '2', item: 'Limes', purpose: 'Beauty Stir Fry, The Glow Bowl', trip: 'all' }
    ],
    'Refrigerator & Freezer': [
      { amount: '1 bag', item: 'Shelled edamame', purpose: 'Garlic-Lemon Kale Sauté', trip: 'all' },
      { amount: '1 tub', item: 'Oil-free hummus (or make)', purpose: 'Dips for veggies', trip: 'all' },
      { amount: '1 carton', item: 'Unsweetened soy milk', purpose: 'Beauty Oatmeal', trip: 'all' },
      { amount: '1 small', item: 'White miso', purpose: 'Citrus Glow Dressing', trip: 'all' }
    ],
    'Cans, Jars & Shelf-Stable': [
      { amount: '2 cans (15 oz)', item: 'Cannellini beans', purpose: 'Bean & Kale Soup', trip: 'all' },
      { amount: '1 can (15 oz)', item: 'Black beans', purpose: 'Anti-Aging Salad', trip: 'all' },
      { amount: '1 can (15 oz)', item: 'Chickpeas', purpose: 'Anti-Aging Salad', trip: 'all' },
      { amount: '30 oz', item: 'Diced tomatoes', purpose: 'Bean & Kale Soup', trip: 'all' },
      { amount: '2–3 boxes', item: 'Sodium-free vegetable broth', purpose: 'Soups', trip: 'all' },
      { amount: '1 box', item: 'Quinoa', purpose: 'Anti-Aging Salad', trip: 'all' },
      { amount: '1 bag', item: 'Barley or brown rice', purpose: 'Bean & Kale Soup', trip: 'all' },
      { amount: '1 container', item: 'Rolled oats', purpose: 'Beauty Oatmeal, Energy Bites', trip: 'all' },
      { amount: '1 tub', item: 'Medjool dates (or date paste)', purpose: 'Spirulina Energy Bites', trip: 'all' },
      { amount: '1 small', item: 'Spirulina powder', purpose: 'Spirulina Energy Bites', trip: 'all' },
      { amount: '1 small', item: 'Unsweetened cacao powder', purpose: 'Spirulina Energy Bites', trip: 'all' },
      { amount: '1 bag', item: 'Chia seeds', purpose: 'Spirulina Energy Bites', trip: 'all' },
      { amount: '1', item: 'Turmeric powder', purpose: 'Bean & Kale Soup', trip: 'all' },
      { amount: '1', item: 'Smoked paprika', purpose: 'Soup topping', trip: 'all' },
      { amount: '1 bottle', item: 'Balsamic vinegar', purpose: 'Salad dressing', trip: 'all' },
      { amount: '1 jar', item: 'Salt-free salsa', purpose: 'Veggie Day dip, soup variation', trip: 'all' },
      { amount: '1', item: 'Ground cinnamon', purpose: 'Beauty Oatmeal', trip: 'all' },
      { amount: '1 canister', item: 'Nutritional yeast', purpose: 'Sweet Potato Breakfast Bowl', trip: 'all' },
      { amount: '1 small bag', item: 'Sesame seeds', purpose: 'The Glow Bowl garnish', trip: 'all' },
      { amount: '1 can/bag', item: 'Green or brown lentils', purpose: 'The Glow Bowl', trip: 'all' }
    ]
  },
  pantry: {
    'Prep-Ahead / Batch Cook (before Day 1)': [
      { amount: '1 big pot', item: 'Weight Loss Soup', purpose: 'Pre-load before meals all week', trip: 'all' },
      { amount: 'a batch', item: 'Cooked beans (various types)', purpose: 'Soups, salads, bowls', trip: 'all' },
      { amount: 'a batch', item: 'Steamed / sautéed greens', purpose: '6 servings of greens daily', trip: 'all' },
      { amount: 'a tray', item: 'Roasted sweet potatoes & veggies', purpose: 'Sides, Veggie Day', trip: 'all' },
      { amount: 'a batch', item: 'Cooked grains (barley, brown rice, or quinoa)', purpose: 'Bean & Kale Soup, bowls', trip: 'all' },
      { amount: 'to taste', item: 'Oil-free hummus, sauces & salad dressings', purpose: 'Dips & dressings', trip: 'all' }
    ]
  }
};
