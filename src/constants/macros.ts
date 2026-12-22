export interface Macros {
  calories: number;
  protein: number; // grams
  carbs: number; // grams
  fat: number; // grams
}

export const sumMacros = (list: Macros[]): Macros =>
  list.reduce(
    (total, m) => ({
      calories: total.calories + m.calories,
      protein: total.protein + m.protein,
      carbs: total.carbs + m.carbs,
      fat: total.fat + m.fat,
    }),
    { calories: 0, protein: 0, carbs: 0, fat: 0 },
  );

export const formatMacros = (m: Macros) =>
  `${Math.round(m.calories)} cal · ${Math.round(m.protein)}g P · ${Math.round(
    m.carbs,
  )}g C · ${Math.round(m.fat)}g F`;
