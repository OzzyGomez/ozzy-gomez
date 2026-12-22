import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import clsx from 'clsx';
import Page from '../../Components/Page';
import PageHeading from '../../Components/PageHeading';
import { formatMacros } from '../../constants/macros';
import {
  findRecipe,
  Recipe as RecipeType,
  recipeMacros,
} from '../Recipes/data';

const SectionTitle = ({ children }: { children: React.ReactNode }) => (
  <h2 className="text-sm tracking-widest uppercase mb-4">{children}</h2>
);

/** Checked items are saved in the browser so the list survives a refresh. */
const useCheckedItems = (slug: string) => {
  const key = `shopping-list:${slug}`;
  const [checked, setChecked] = useState<string[]>(() => {
    try {
      return JSON.parse(localStorage.getItem(key) ?? '[]');
    } catch {
      return [];
    }
  });
  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(checked));
    } catch {
      // Storage can be unavailable (private browsing); the list still works.
    }
  }, [key, checked]);
  const toggle = (name: string) =>
    setChecked((list) =>
      list.includes(name) ? list.filter((n) => n !== name) : [...list, name],
    );
  return { checked, toggle, clear: () => setChecked([]) };
};

const ShoppingList = ({ recipe }: { recipe: RecipeType }) => {
  const { checked, toggle, clear } = useCheckedItems(recipe.slug);
  const items = recipe.ingredients.map((i) => ({
    name: i.product?.name ?? i.item,
    link: i.product?.link,
    optional: i.optional,
  }));

  return (
    <section>
      <div className="flex justify-between items-baseline">
        <SectionTitle>Shopping list</SectionTitle>
        {checked.length > 0 && (
          <button
            type="button"
            onClick={clear}
            className="text-sm font-light underline underline-offset-4 hover:opacity-50"
          >
            Clear
          </button>
        )}
      </div>
      <ul className="border-2 border-black divide-y divide-neutral-200">
        {items.map((item) => {
          const isChecked = checked.includes(item.name);
          return (
            <li key={item.name} className="p-4 flex items-center gap-4">
              <label className="flex items-center gap-4 flex-1 cursor-pointer">
                <input
                  type="checkbox"
                  checked={isChecked}
                  onChange={() => toggle(item.name)}
                  className="w-5 h-5 accent-black flex-shrink-0"
                />
                <span
                  className={clsx(isChecked && 'line-through text-neutral-400')}
                >
                  {item.name}
                  {item.optional && (
                    <span className="text-neutral-500 font-light">
                      {' '}
                      (optional)
                    </span>
                  )}
                </span>
              </label>
              {item.link && (
                <a
                  href={item.link}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`${item.name} product page`}
                  className="hover:opacity-50"
                >
                  <FontAwesomeIcon
                    icon="arrow-up-right-from-square"
                    size="sm"
                  />
                </a>
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
};

const Recipe = () => {
  const { slug } = useParams();
  const recipe = findRecipe(slug);

  if (!recipe) {
    return (
      <Page>
        <PageHeading title="Recipe not found" />
        <p className="text-center">
          <Link
            to="/projects/recipes"
            className="underline underline-offset-4 hover:opacity-50"
          >
            Back to all recipes
          </Link>
        </p>
      </Page>
    );
  }

  const macros = recipeMacros(recipe);
  const hasOptional = recipe.ingredients.some((i) => i.optional && i.macros);

  return (
    <Page>
      <div className="max-w-2xl mx-auto w-full">
        <Link
          to="/projects/recipes"
          className="inline-flex items-center gap-2 text-sm font-light hover:opacity-50 mb-6"
        >
          <FontAwesomeIcon icon="arrow-left" /> All recipes
        </Link>

        <PageHeading title={recipe.title} subtitle={recipe.description} />

        <div className="grid grid-cols-3 gap-4 mb-12">
          {[
            { label: 'Servings', value: recipe.servings },
            { label: 'Time', value: recipe.time },
            { label: 'Type', value: recipe.tags[0] },
          ].map((stat) => (
            <div
              key={stat.label}
              className="border-2 border-black p-3 text-center"
            >
              <div className="font-light">{stat.value}</div>
              <div className="text-xs tracking-widest uppercase text-neutral-500 mt-1">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        <section className="mb-12">
          <SectionTitle>Macros per serving</SectionTitle>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {[
              {
                label: 'Calories',
                value: Math.round(macros.calories),
                unit: '',
              },
              {
                label: 'Protein',
                value: Math.round(macros.protein),
                unit: 'g',
              },
              { label: 'Carbs', value: Math.round(macros.carbs), unit: 'g' },
              { label: 'Fat', value: Math.round(macros.fat), unit: 'g' },
            ].map((stat) => (
              <div key={stat.label} className="border-2 border-black p-4">
                <div className="text-3xl font-light tabular-nums">
                  {stat.value}
                  <span className="text-lg text-neutral-500">{stat.unit}</span>
                </div>
                <div className="text-xs tracking-widest uppercase text-neutral-500 mt-1">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
          <p className="text-sm font-light text-neutral-500 mt-3">
            Approximate, from package labels.
            {hasOptional && ' Optional toppings not included.'}
          </p>
        </section>

        <section className="mb-12">
          <SectionTitle>Ingredients</SectionTitle>
          <ul className="border-2 border-black divide-y divide-neutral-200">
            {recipe.ingredients.map((ingredient) => (
              <li
                key={ingredient.item}
                className="p-4 flex flex-col sm:flex-row gap-1 sm:gap-4"
              >
                <span className="sm:w-36 flex-shrink-0 font-light text-neutral-500">
                  {ingredient.amount}
                </span>
                <span className="flex-1">
                  {ingredient.item}
                  {ingredient.optional && (
                    <span className="text-neutral-500 font-light">
                      {' '}
                      (optional)
                    </span>
                  )}
                  {ingredient.note && (
                    <span className="block text-sm font-light text-neutral-500">
                      {ingredient.note}
                    </span>
                  )}
                </span>
                {ingredient.macros && (
                  <span className="text-sm font-light text-neutral-500 tabular-nums sm:text-right">
                    {formatMacros(ingredient.macros)}
                  </span>
                )}
              </li>
            ))}
          </ul>
        </section>

        <section className="mb-12">
          <SectionTitle>Instructions</SectionTitle>
          <ol className="flex flex-col gap-4">
            {recipe.steps.map((step, index) => (
              <li key={index} className="flex gap-4">
                <span className="w-8 h-8 flex-shrink-0 border-2 border-black flex items-center justify-center text-sm">
                  {index + 1}
                </span>
                <span className="pt-1">{step}</span>
              </li>
            ))}
          </ol>
        </section>

        {recipe.notes && recipe.notes.length > 0 && (
          <section className="mb-12">
            <SectionTitle>Notes</SectionTitle>
            <ul className="flex flex-col gap-3">
              {recipe.notes.map((note) => (
                <li
                  key={note}
                  className="border-l-2 border-black pl-4 font-light"
                >
                  {note}
                </li>
              ))}
            </ul>
          </section>
        )}

        <ShoppingList recipe={recipe} />
      </div>
    </Page>
  );
};

export default Recipe;
