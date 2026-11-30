// Recipe data for the free Edible Recipe Finder (/edible-recipe-finder).
// Everything runs in the visitor's browser. Keep copy free of em dashes (site rule).

export type Diet = 'vegan' | 'vegetarian' | 'glutenFree' | 'dairyFree' | 'keto' | 'paleo';
export type Allergen = 'dairy' | 'eggs' | 'gluten' | 'peanuts' | 'treeNuts' | 'soy' | 'coconut';
export type Infusion = 'butter' | 'oil';
export type Style = 'sweet' | 'savory';

export interface EdibleRecipe {
  slug: string;
  name: string;
  summary: string;
  image: string;
  imageAlt: string;
  diets: Diet[];
  contains: Allergen[];
  labelCheck?: string;
  infusion: Infusion;
  worksWith: Infusion[];
  infusionLabel: string;
  infusionTbsp: number;
  servings: number;
  servingLabel: string;
  style: Style;
  noBake: boolean;
  minutes: number;
  timeLabel: string;
  ingredients: string[];
  steps: string[];
  swaps: string[];
}

export const DIETS: { key: Diet; label: string }[] = [
  { key: 'vegan', label: 'Vegan' },
  { key: 'vegetarian', label: 'Vegetarian' },
  { key: 'glutenFree', label: 'Gluten-free' },
  { key: 'dairyFree', label: 'Dairy-free' },
  { key: 'keto', label: 'Keto' },
  { key: 'paleo', label: 'Paleo' },
];

export const ALLERGENS: { key: Allergen; label: string }[] = [
  { key: 'dairy', label: 'Dairy' },
  { key: 'eggs', label: 'Eggs' },
  { key: 'gluten', label: 'Gluten' },
  { key: 'peanuts', label: 'Peanuts' },
  { key: 'treeNuts', label: 'Tree nuts' },
  { key: 'soy', label: 'Soy' },
  { key: 'coconut', label: 'Coconut' },
];

export const edibleRecipes: EdibleRecipe[] = [
  {
    slug: 'classic-cannabutter-brownies',
    name: 'Classic Cannabutter Brownies',
    summary: 'Fudgy, one-bowl brownies and the easiest first edible to get right.',
    image: '/images/edible-recipes/classic-brownies.webp',
    imageAlt: 'Stack of fudgy homemade cannabutter brownies on parchment',
    diets: ['vegetarian'],
    contains: ['dairy', 'eggs', 'gluten'],
    infusion: 'butter', worksWith: ['butter', 'oil'],
    infusionLabel: '1/2 cup (8 tbsp) cannabutter', infusionTbsp: 8,
    servings: 16, servingLabel: 'squares',
    style: 'sweet', noBake: false, minutes: 40, timeLabel: '40 min',
    ingredients: ['1/2 cup (8 tbsp) cannabutter, melted', '1 cup granulated sugar', '2 large eggs', '1 tsp vanilla extract', '1/3 cup unsweetened cocoa powder', '1/2 cup all-purpose flour', '1/4 tsp baking powder', '1/4 tsp salt'],
    steps: ['Heat the oven to 350°F (175°C) and line an 8 x 8 inch pan with parchment.', 'Whisk the melted cannabutter with the sugar, then whisk in the eggs and vanilla until glossy.', 'Sift in the cocoa, flour, baking powder and salt, and fold until no dry streaks remain.', 'Spread the batter evenly in the pan and bake for 20 to 25 minutes, until the center is just set.', 'Cool completely, then cut into 16 equal squares.'],
    swaps: ['Cannabis-infused coconut oil works 1:1 in place of cannabutter.', 'Stir the batter thoroughly so every square gets an even share.'],
  },
  {
    slug: 'vegan-fudgy-brownies',
    name: 'Vegan Fudgy Brownies',
    summary: 'Rich, dairy-free and egg-free brownies made with infused coconut oil and flax.',
    image: '/images/edible-recipes/vegan-fudgy-brownies.webp',
    imageAlt: 'Stack of vegan fudgy brownies made with cannabis coconut oil',
    diets: ['vegan', 'vegetarian', 'dairyFree'],
    contains: ['gluten', 'coconut'],
    labelCheck: 'Check chocolate chip labels for milk or soy.',
    infusion: 'oil', worksWith: ['oil'],
    infusionLabel: '1/2 cup (8 tbsp) cannabis coconut oil', infusionTbsp: 8,
    servings: 16, servingLabel: 'squares',
    style: 'sweet', noBake: false, minutes: 45, timeLabel: '45 min',
    ingredients: ['2 tbsp ground flaxseed mixed with 5 tbsp water', '1/2 cup (8 tbsp) cannabis-infused coconut oil, melted', '1 cup granulated sugar', '1/4 cup oat milk', '1 tsp vanilla extract', '1/2 cup unsweetened cocoa powder', '3/4 cup all-purpose flour', '1/2 tsp baking powder', '1/4 tsp salt', '1/2 cup dairy-free chocolate chips'],
    steps: ['Stir the flaxseed and water together and let it thicken for 10 minutes.', 'Heat the oven to 350°F (175°C) and line an 8 x 8 inch pan with parchment.', 'Whisk the melted infused oil, sugar, oat milk, vanilla and flax mixture until smooth.', 'Fold in the cocoa, flour, baking powder, salt and chocolate chips.', 'Bake for 25 to 30 minutes, cool completely and cut into 16 equal squares.'],
    swaps: ['Use a 1:1 gluten-free baking flour to make these gluten-free too.'],
  },
  {
    slug: 'gluten-free-chocolate-chip-cookies',
    name: 'Gluten-Free Chocolate Chip Cookies',
    summary: 'Golden, chewy cookies made with a 1:1 gluten-free flour blend.',
    image: '/images/edible-recipes/gluten-free-chocolate-chip-cookies.webp',
    imageAlt: 'Plate of gluten-free cannabutter chocolate chip cookies',
    diets: ['vegetarian', 'glutenFree'],
    contains: ['dairy', 'eggs'],
    labelCheck: 'Check chocolate chip labels for soy and gluten-free certification.',
    infusion: 'butter', worksWith: ['butter'],
    infusionLabel: '1/2 cup (8 tbsp) cannabutter', infusionTbsp: 8,
    servings: 20, servingLabel: 'cookies',
    style: 'sweet', noBake: false, minutes: 30, timeLabel: '30 min',
    ingredients: ['1/2 cup (8 tbsp) cannabutter, softened', '1/2 cup packed brown sugar', '1/4 cup granulated sugar', '1 large egg', '1 tsp vanilla extract', '1 1/4 cups gluten-free 1:1 baking flour (with xanthan gum)', '1/2 tsp baking soda', '1/4 tsp salt', '3/4 cup chocolate chips'],
    steps: ['Heat the oven to 350°F (175°C) and line two baking sheets.', 'Beat the cannabutter and both sugars until creamy, then beat in the egg and vanilla.', 'Mix in the flour, baking soda and salt, then the chocolate chips. Chill the dough for 15 minutes.', 'Scoop 20 equal balls (a 1 1/2 tbsp scoop helps) and bake for 10 to 12 minutes.', 'Cool on the sheet for 5 minutes; they firm up as they cool.'],
    swaps: ['Weigh the dough and divide by 20 for the most even cookies.'],
  },
  {
    slug: 'vegan-double-chocolate-cookies',
    name: 'Vegan Double Chocolate Cookies',
    summary: 'Soft, crackly chocolate cookies with no dairy and no eggs.',
    image: '/images/edible-recipes/vegan-double-chocolate-cookies.webp',
    imageAlt: 'Plate of vegan double chocolate cookies made with cannabis coconut oil',
    diets: ['vegan', 'vegetarian', 'dairyFree'],
    contains: ['gluten', 'coconut'],
    labelCheck: 'Check chocolate chip labels for milk or soy.',
    infusion: 'oil', worksWith: ['oil'],
    infusionLabel: '6 tbsp cannabis coconut oil', infusionTbsp: 6,
    servings: 18, servingLabel: 'cookies',
    style: 'sweet', noBake: false, minutes: 30, timeLabel: '30 min',
    ingredients: ['1 tbsp ground flaxseed mixed with 3 tbsp water', '6 tbsp cannabis-infused coconut oil, melted', '3/4 cup packed brown sugar', '2 tbsp oat milk', '1 tsp vanilla extract', '1 cup all-purpose flour', '1/3 cup unsweetened cocoa powder', '1/2 tsp baking soda', '1/4 tsp salt', '1/2 cup dairy-free chocolate chips'],
    steps: ['Stir the flaxseed and water together and rest for 5 minutes.', 'Heat the oven to 350°F (175°C) and line a baking sheet.', 'Whisk the melted infused oil, brown sugar, oat milk, vanilla and flax mixture.', 'Stir in the flour, cocoa, baking soda, salt and chips. The dough will be thick.', 'Scoop 18 equal balls and bake for 9 to 11 minutes; the centers stay soft as they cool.'],
    swaps: ['A gluten-free 1:1 flour blend works here too.'],
  },
  {
    slug: 'cannabutter-crispy-rice-treats',
    name: 'Cannabutter Crispy Rice Treats',
    summary: 'A nostalgic no-bake treat that comes together in 20 minutes.',
    image: '/images/edible-recipes/crispy-rice-treats.webp',
    imageAlt: 'Squares of cannabutter crispy rice treats on parchment',
    diets: [],
    contains: ['dairy', 'gluten'],
    labelCheck: 'Marshmallows contain gelatin. Many crisp rice cereals contain barley malt (gluten).',
    infusion: 'butter', worksWith: ['butter', 'oil'],
    infusionLabel: '3 tbsp cannabutter', infusionTbsp: 3,
    servings: 16, servingLabel: 'squares',
    style: 'sweet', noBake: true, minutes: 20, timeLabel: '20 min',
    ingredients: ['3 tbsp cannabutter', '1 bag (10 oz) mini marshmallows', '6 cups crisp rice cereal', 'Pinch of salt'],
    steps: ['Butter a 9 x 13 inch pan.', 'Melt the cannabutter in a large pot over low heat. Low heat protects your infusion.', 'Add the marshmallows and stir until just melted, then take the pot off the heat and add the salt.', 'Fold in the cereal until every piece is coated, then press gently into the pan.', 'Cool for 30 minutes and cut into 16 equal squares.'],
    swaps: ['Use a certified gluten-free crisp rice cereal to make these gluten-free.', 'Infused coconut oil works in place of cannabutter.'],
  },
  {
    slug: 'dark-chocolate-bark',
    name: 'Dark Chocolate Bark',
    summary: 'Glossy dark chocolate with raspberries and seeds. No oven, no dairy.',
    image: '/images/edible-recipes/dark-chocolate-bark.webp',
    imageAlt: 'Broken pieces of dark chocolate bark made with cannabis coconut oil',
    diets: ['vegan', 'vegetarian', 'dairyFree', 'glutenFree'],
    contains: ['coconut'],
    labelCheck: 'Many dark chocolates contain soy lecithin or milk traces. Read the label.',
    infusion: 'oil', worksWith: ['oil'],
    infusionLabel: '2 tbsp cannabis coconut oil', infusionTbsp: 2,
    servings: 20, servingLabel: 'pieces',
    style: 'sweet', noBake: true, minutes: 45, timeLabel: '15 min + 30 min chill',
    ingredients: ['10 oz dairy-free dark chocolate (70% or higher), chopped', '2 tbsp cannabis-infused coconut oil', '2 tbsp freeze-dried raspberries', '2 tbsp pumpkin seeds', 'Flaky sea salt'],
    steps: ['Line a baking sheet with parchment.', 'Melt the chocolate gently in a heatproof bowl set over barely simmering water, stirring often.', 'Take it off the heat and stir in the infused coconut oil for a full minute so it blends evenly.', 'Spread into a thin, even rectangle and scatter the raspberries, seeds and salt on top.', 'Score into 20 equal pieces before it fully sets, chill for 30 minutes, then break along the lines.'],
    swaps: ['Swap the toppings for anything that fits your diet: coconut flakes, sunflower seeds or orange zest.'],
  },
  {
    slug: 'garlic-herb-cannabutter-bread',
    name: 'Garlic Herb Cannabutter Bread',
    summary: 'Crisp, savory garlic bread for anyone who does not want something sweet.',
    image: '/images/edible-recipes/garlic-herb-bread.webp',
    imageAlt: 'Slices of garlic herb bread made with cannabutter',
    diets: ['vegetarian'],
    contains: ['dairy', 'gluten'],
    infusion: 'butter', worksWith: ['butter', 'oil'],
    infusionLabel: '4 tbsp cannabutter', infusionTbsp: 4,
    servings: 16, servingLabel: 'slices',
    style: 'savory', noBake: false, minutes: 15, timeLabel: '15 min',
    ingredients: ['4 tbsp cannabutter, softened', '2 cloves garlic, minced', '2 tbsp chopped fresh parsley', '2 tbsp grated parmesan', 'Pinch of salt', '1 baguette, cut into 16 slices'],
    steps: ['Heat the oven to 400°F (205°C).', 'Mash the cannabutter with the garlic, parsley, parmesan and salt until evenly mixed.', 'Lay the slices on a baking sheet and spread the same amount on each, about 3/4 teaspoon.', 'Bake for 8 to 10 minutes, until the edges are golden.'],
    swaps: ['Cannabis-infused olive oil brushed on each slice makes it dairy-free (skip the parmesan).', 'Use gluten-free bread for a gluten-free version.'],
  },
  {
    slug: 'cinnamon-sugar-toast',
    name: 'Cinnamon Sugar Toast',
    summary: 'The simplest sweet edible: four slices, one teaspoon each.',
    image: '/images/edible-recipes/cinnamon-sugar-toast.webp',
    imageAlt: 'Two slices of cinnamon sugar toast made with cannabutter',
    diets: ['vegetarian'],
    contains: ['dairy', 'gluten'],
    infusion: 'butter', worksWith: ['butter', 'oil'],
    infusionLabel: '4 tsp cannabutter', infusionTbsp: 4 / 3,
    servings: 4, servingLabel: 'slices',
    style: 'sweet', noBake: false, minutes: 10, timeLabel: '10 min',
    ingredients: ['4 slices thick bread (brioche or sourdough)', '4 tsp cannabutter, softened', '2 tbsp granulated sugar', '1 tsp ground cinnamon'],
    steps: ['Toast the bread lightly.', 'Mix the sugar and cinnamon in a small bowl.', 'Spread exactly 1 teaspoon of cannabutter on each slice, right to the edges.', 'Sprinkle with cinnamon sugar and broil for 1 to 2 minutes until bubbly, watching closely.'],
    swaps: ['Infused coconut oil and vegan bread make it vegan.', 'Gluten-free bread works perfectly.'],
  },
  {
    slug: 'garlic-parmesan-butter-pasta',
    name: 'Garlic Parmesan Butter Pasta',
    summary: 'A cozy savory dinner that portions cleanly into four bowls.',
    image: '/images/edible-recipes/garlic-parmesan-pasta.webp',
    imageAlt: 'Bowl of garlic parmesan butter pasta made with cannabutter',
    diets: ['vegetarian'],
    contains: ['dairy', 'gluten'],
    labelCheck: 'Some fresh pastas contain eggs.',
    infusion: 'butter', worksWith: ['butter', 'oil'],
    infusionLabel: '4 tbsp cannabutter', infusionTbsp: 4,
    servings: 4, servingLabel: 'bowls',
    style: 'savory', noBake: false, minutes: 20, timeLabel: '20 min',
    ingredients: ['8 oz spaghetti', '4 tbsp cannabutter', '3 cloves garlic, minced', '1/2 cup grated parmesan', '1/4 cup reserved pasta water', 'Chopped parsley, salt and pepper'],
    steps: ['Cook the pasta in salted water and reserve 1/2 cup of the cooking water.', 'Melt the cannabutter over low heat with the garlic for 1 to 2 minutes until fragrant. Do not let it brown.', 'Off the heat, toss the pasta with the garlic butter, parmesan and splashes of pasta water until glossy.', 'Divide into 4 equal bowls and finish with parsley, salt and pepper.'],
    swaps: ['Gluten-free pasta works 1:1.', 'Weigh the finished pasta and divide by 4 for even bowls.'],
  },
  {
    slug: 'no-bake-peanut-butter-oat-bites',
    name: 'No-Bake Peanut Butter Oat Bites',
    summary: 'Chewy energy bites that are vegan, dairy-free and gluten-free.',
    image: '/images/edible-recipes/peanut-butter-oat-bites.webp',
    imageAlt: 'Bowl of no-bake peanut butter oat bites with chocolate chips',
    diets: ['vegan', 'vegetarian', 'dairyFree', 'glutenFree'],
    contains: ['peanuts', 'coconut'],
    labelCheck: 'Use oats labeled gluten-free and dairy-free chocolate chips.',
    infusion: 'oil', worksWith: ['oil', 'butter'],
    infusionLabel: '2 tbsp cannabis coconut oil', infusionTbsp: 2,
    servings: 16, servingLabel: 'bites',
    style: 'sweet', noBake: true, minutes: 15, timeLabel: '15 min + chill',
    ingredients: ['1 cup rolled oats (certified gluten-free)', '1/2 cup creamy peanut butter', '1/4 cup maple syrup', '2 tbsp cannabis-infused coconut oil, melted', '1/3 cup dairy-free mini chocolate chips', '1 tbsp chia seeds', 'Pinch of salt'],
    steps: ['Stir the peanut butter, maple syrup and melted infused oil until smooth.', 'Add the oats, chocolate chips, chia seeds and salt and mix well.', 'Chill for 15 minutes so the mixture firms up.', 'Roll into 16 equal balls with a 1 tbsp scoop. Keep them refrigerated and clearly labeled.'],
    swaps: ['Sunflower seed butter makes these peanut-free and nut-free.', 'Melted cannabutter works if you are not vegan.'],
  },
  {
    slug: 'coconut-chia-pudding',
    name: 'Coconut Chia Pudding',
    summary: 'Creamy, make-ahead pudding that fits keto, paleo and vegan diets.',
    image: '/images/edible-recipes/coconut-chia-pudding.webp',
    imageAlt: 'Glass of coconut chia pudding topped with raspberries',
    diets: ['vegan', 'vegetarian', 'dairyFree', 'glutenFree', 'keto', 'paleo'],
    contains: ['coconut'],
    infusion: 'oil', worksWith: ['oil'],
    infusionLabel: '4 tsp cannabis coconut oil', infusionTbsp: 4 / 3,
    servings: 4, servingLabel: 'jars',
    style: 'sweet', noBake: true, minutes: 10, timeLabel: '10 min + 4 hr chill',
    ingredients: ['1 can (13.5 oz) full-fat coconut milk, at room temperature', '1/2 cup chia seeds', '4 tsp cannabis-infused coconut oil, melted', '1 tbsp monk fruit sweetener (or maple syrup if not keto)', '1 tsp vanilla extract', 'Raspberries and coconut flakes to serve'],
    steps: ['Whisk the coconut milk, melted infused oil, sweetener and vanilla together thoroughly.', 'Whisk in the chia seeds, rest for 5 minutes, then whisk again to break up any clumps.', 'Divide evenly into 4 jars.', 'Refrigerate for at least 4 hours or overnight, then top with berries and coconut.'],
    swaps: ['Use maple syrup instead of monk fruit for a paleo version.', 'Mix before dividing so the oil is spread evenly through every jar.'],
  },
  {
    slug: 'keto-bacon-cheese-egg-bites',
    name: 'Keto Bacon and Cheese Egg Bites',
    summary: 'Savory, high-protein bites with almost no carbs.',
    image: '/images/edible-recipes/keto-egg-bites.webp',
    imageAlt: 'Keto bacon and cheese egg bites made with cannabutter',
    diets: ['keto', 'glutenFree'],
    contains: ['dairy', 'eggs'],
    infusion: 'butter', worksWith: ['butter', 'oil'],
    infusionLabel: '2 tbsp cannabutter', infusionTbsp: 2,
    servings: 12, servingLabel: 'bites',
    style: 'savory', noBake: false, minutes: 30, timeLabel: '30 min',
    ingredients: ['6 large eggs', '2 tbsp cannabutter, melted and slightly cooled', '1/4 cup heavy cream', '3/4 cup shredded cheddar', '4 slices cooked bacon, chopped', '2 green onions, sliced', 'Salt and pepper'],
    steps: ['Heat the oven to 350°F (175°C) and grease a 12-cup muffin tin (silicone is easiest).', 'Whisk the eggs, cream, salt and pepper, then whisk in the melted cannabutter.', 'Divide the bacon, cheese and green onion among the 12 cups.', 'Pour the egg mixture evenly over the fillings, stirring between pours so the butter stays mixed in.', 'Bake for 18 to 22 minutes until just set, then cool for 5 minutes.'],
    swaps: ['Swap the bacon for spinach and peppers for a vegetarian keto version.'],
  },
];
