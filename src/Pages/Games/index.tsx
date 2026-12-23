import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import Page from '../../Components/Page';
import PageHeading from '../../Components/PageHeading';
import { games } from './data';

const Games = () => {
  return (
    <Page>
      <PageHeading title="Games" subtitle="Games I've made." />
      <div className="flex flex-col gap-16">
        {games.map((game) => (
          <article
            key={game.link}
            className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-center"
          >
            <a
              href={game.link}
              target="_blank"
              rel="noreferrer"
              className="lg:col-span-3 block overflow-hidden rounded-3xl shadow-xl group"
            >
              <img
                src={game.image}
                alt={`${game.title} title screen`}
                className="w-full h-auto block [image-rendering:pixelated]"
              />
            </a>

            <div className="lg:col-span-2 flex flex-col gap-5">
              <div className="flex flex-wrap gap-2">
                {game.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs tracking-widest uppercase border border-black px-2 py-0.5"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <h2 className="text-3xl sm:text-4xl font-light">{game.title}</h2>
              <p className="font-light text-neutral-600">{game.description}</p>

              <a
                href={game.link}
                target="_blank"
                rel="noreferrer"
                className="self-start border-2 border-black px-6 py-3 flex items-center gap-3 hover:bg-black hover:text-white transition-colors"
              >
                <FontAwesomeIcon icon="gamepad" />
                Play now
                <FontAwesomeIcon icon="arrow-up-right-from-square" size="sm" />
              </a>
            </div>
          </article>
        ))}
      </div>
    </Page>
  );
};

export default Games;
