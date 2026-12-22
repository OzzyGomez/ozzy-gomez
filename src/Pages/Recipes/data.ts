// Every recipe on the site comes from this file.
// The slug is used in the URL: /#/projects/recipes/<slug>

import { Macros, sumMacros } from '../../constants/macros';
import { Product, products } from '../../constants/products';

export interface Ingredient {
  amount: string;
  item: string;
  note?: string;
  optional?: boolean;
  /** What to buy. Shown in the shopping list, with a link when it has one. */
  product?: Product;
  /** Macros for the amount listed, from the package label. */
  macros?: Macros;
}

export interface Recipe {
  slug: string;
  title: string;
  description: string;
  servings: number;
  time: string;
  tags: string[];
  ingredients: Ingredient[];
  steps: string[];
  /** Tips and substitutions, shown after the instructions. */
  notes?: string[];
}

export const recipes: Recipe[] = [
  {
    slug: 'protein-overnight-oats',
    title: 'Protein Overnight Oats',
    description:
      'My go-to breakfast. Mix it the night before, eat it cold in the morning.',
    servings: 1,
    time: '5 min + overnight',
    tags: ['Breakfast', 'Meal prep'],
    ingredients: [
      {
        amount: '1 container (150 g)',
        item: 'Dannon Light + Fit vanilla Greek yogurt',
        product: products.lightFitVanillaGreek,
        macros: { calories: 80, protein: 12, carbs: 9, fat: 0 },
      },
      {
        amount: '½ cup (40 g)',
        item: 'Old-fashioned rolled oats',
        product: products.rolledOats,
        macros: { calories: 150, protein: 5, carbs: 27, fat: 3 },
      },
      {
        amount: '60 g',
        item: 'Unsweetened almond milk',
        product: products.almondMilk,
        macros: { calories: 8, protein: 0.3, carbs: 0.3, fat: 0.6 },
      },
      {
        amount: '1 scoop (31 g)',
        item: 'Whey-casein protein powder',
        note: 'I use PEScience Select',
        product: products.pescienceSelect,
        macros: { calories: 120, protein: 24, carbs: 2.5, fat: 1.5 },
      },
      {
        amount: 'To top',
        item: 'Fat-free whipped cream',
        note: 'add right before eating',
        optional: true,
        product: products.fatFreeWhippedCream,
        macros: { calories: 5, protein: 0, carbs: 1, fat: 0 },
      },
    ],
    steps: [
      'Combine the yogurt, oats, almond milk and protein powder in a jar or container and mix well.',
      'Cover and leave in the fridge overnight.',
      'Top with fat-free whipped cream right before eating, if you like.',
    ],
    notes: [
      'You can use regular whey protein instead. It changes the consistency: whey makes it runnier, whey-casein makes it thicker.',
    ],
  },
];

export const findRecipe = (slug?: string) =>
  recipes.find((recipe) => recipe.slug === slug);

/** Macros per serving, not counting optional ingredients. */
export const recipeMacros = (recipe: Recipe): Macros => {
  const total = sumMacros(
    recipe.ingredients
      .filter((i) => !i.optional && i.macros)
      .map((i) => i.macros as Macros),
  );
  return {
    calories: total.calories / recipe.servings,
    protein: total.protein / recipe.servings,
    carbs: total.carbs / recipe.servings,
    fat: total.fat / recipe.servings,
  };
};
