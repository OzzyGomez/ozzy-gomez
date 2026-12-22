import { products } from '../../constants/products';

// Everything on the "My Cut" page comes from this file. Edit it to update the page.

export const startDate = '2027-01-01'; // YYYY-MM-DD
export const endDate = '2027-04-01'; // or when I hit my goal weight

export const intro =
  "This is an aggressive cut. I know what I'm doing, but it isn't for everyone, so try it at your own risk. If you want to follow along, here's exactly what I'm doing.";

export const calories = { min: 1500, max: 1800 };

export interface Meal {
  name: string; // e.g. "Breakfast"
  food: string;
  /** Slug of a recipe in src/Pages/Recipes/data.ts */
  recipe?: string;
}

export const meals: Meal[] = [
  {
    name: 'Breakfast',
    food: 'Protein overnight oats',
    recipe: 'protein-overnight-oats',
  },
];

export interface Staple {
  name: string;
  /** Short line shown under the name, e.g. why you buy it or how you use it. */
  info?: string;
  /** Product page or store link. The card becomes clickable when set. */
  link?: string;
}

export interface StapleGroup {
  title: string;
  items: Staple[];
}

export const staples: StapleGroup[] = [
  {
    title: 'Breakfast',
    items: [
      { ...products.lightFitVanillaGreek, info: 'Base for overnight oats' },
      { ...products.rolledOats, info: 'Base for overnight oats' },
      products.almondMilk,
      { ...products.pescienceSelect, info: 'Whey-casein blend' },
      { ...products.fatFreeWhippedCream, info: 'Topping' },
    ],
  },
  {
    title: 'Bread, buns & wraps',
    items: [
      {
        name: "Aunt Millie's Live Carb Smart hamburger buns",
        link: 'https://auntmillies.com/products/live-carb-smart-reg-hamburger-buns',
      },
      {
        name: "Aunt Millie's Live Carb Smart hot dog buns",
        link: 'https://auntmillies.com/products/live-carb-smart-reg-hot-dog-buns',
      },
      {
        name: "L'oven Fresh 35 Calorie Whole Wheat Bread",
        info: 'Aldi',
      },
      {
        name: 'Olé Xtreme Wellness! tortilla wraps',
        link: 'https://olemexicanfoods.com/',
      },
    ],
  },
  {
    title: 'Protein',
    items: [
      { name: 'Chicken breast' },
      { name: 'Turkey' },
      { name: 'Extra lean ground beef' },
    ],
  },
  {
    title: 'Dairy',
    items: [
      {
        name: 'Kraft fat-free shredded cheddar',
        link: 'https://kraftnaturalcheese.com/product/shredded-cheese/cheddar-fat-free/',
      },
      {
        name: 'Kraft fat-free shredded mozzarella',
        link: 'https://kraftnaturalcheese.com/product/shredded-cheese/mozzarella-fat-free/',
      },
    ],
  },
  {
    title: 'Snacks',
    items: [
      { name: 'Roasted edamame' },
      {
        name: 'Drizzilicious',
        link: 'https://drizzilicious.com/',
      },
      {
        name: 'Quest Hero bar: Fruity Cereal',
        link: 'https://www.questnutrition.com/products/fruity-cereal-crispy-hero-protein-bars',
      },
      {
        name: 'Quest Hero bar: Cookies & Cream',
        link: 'https://www.questnutrition.com/products/cookies-cream-hero-bar',
      },
    ],
  },
];

export interface LogEntry {
  date: string; // YYYY-MM-DD, newest first
  note: string;
  avgCalories?: number;
}

// Empty until the cut starts. Add entries newest first, for example:
// { date: '2027-01-07', note: 'First week done.', avgCalories: 1650 },
export const log: LogEntry[] = [];
