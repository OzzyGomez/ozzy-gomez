// Products used in more than one place (recipe shopping lists and My Cut staples).
// Edit a name or link here and it updates everywhere.

export interface Product {
  name: string;
  /** Official product page. */
  link?: string;
}

export const products = {
  lightFitVanillaGreek: {
    name: 'Dannon Light + Fit vanilla Greek yogurt',
    link: 'https://www.lightandfit.com/light-yogurt/greek-yogurt/vanilla/',
  },
  rolledOats: { name: 'Old-fashioned rolled oats' },
  almondMilk: { name: 'Unsweetened almond milk' },
  pescienceSelect: {
    name: 'PEScience Select protein',
    link: 'https://pescience.com/products/select-protein',
  },
  fatFreeWhippedCream: { name: 'Fat-free whipped cream' },
} satisfies Record<string, Product>;
