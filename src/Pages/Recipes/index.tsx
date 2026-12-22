import React from 'react';
import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import Page from '../../Components/Page';
import PageHeading from '../../Components/PageHeading';
import { recipeMacros, recipes } from './data';

const Recipes = () => {
  return (
    <Page>
      <PageHeading
        title="Recipes"
        subtitle="High protein, low calorie takes on food I like."
      />
      <div className="flex flex-wrap gap-4">
        {recipes.map((recipe) => (
          <Link
            key={recipe.slug}
            to={`/projects/recipes/${recipe.slug}`}
            className="group w-full sm:w-80 border-2 border-black p-6 flex flex-col gap-3 hover:bg-black hover:text-white transition-colors"
          >
            <div className="flex flex-wrap gap-2">
              {recipe.tags.map((tag) => (
                <span
                  key={tag}
                  className="text-xs tracking-widest uppercase border border-current px-2 py-0.5"
                >
                  {tag}
                </span>
              ))}
            </div>
            <h2 className="text-2xl font-light">{recipe.title}</h2>
            <p className="font-light text-neutral-600 group-hover:text-neutral-300 flex-1">
              {recipe.description}
            </p>
            <div className="flex justify-between items-center text-sm font-light text-neutral-500 group-hover:text-neutral-300">
              <span>
                {Math.round(recipeMacros(recipe).calories)} cal ·{' '}
                {Math.round(recipeMacros(recipe).protein)}g protein ·{' '}
                {recipe.time}
              </span>
              <FontAwesomeIcon icon="arrow-right" />
            </div>
          </Link>
        ))}
      </div>
    </Page>
  );
};

export default Recipes;
