import React from 'react';
import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import clsx from 'clsx';
import Page from '../../Components/Page';
import PageHeading from '../../Components/PageHeading';
import {
  calories,
  endDate,
  intro,
  log,
  meals,
  startDate,
  staples,
} from './data';

const DAY = 24 * 60 * 60 * 1000;
const toDate = (iso: string) => new Date(`${iso}T00:00:00`);
const formatDate = (iso: string, withYear = true) =>
  toDate(iso).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    ...(withYear && { year: 'numeric' }),
  });

const getStatus = () => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const start = toDate(startDate);
  const end = toDate(endDate);
  const totalDays = Math.round((end.getTime() - start.getTime()) / DAY);
  const day = Math.floor((today.getTime() - start.getTime()) / DAY) + 1;

  if (day < 1) {
    const daysLeft = 1 - day;
    return {
      label: `Starts in ${daysLeft} day${daysLeft === 1 ? '' : 's'}`,
      progress: 0,
    };
  }
  if (day > totalDays) return { label: 'Finished', progress: 1 };
  return { label: `Day ${day} of ${totalDays}`, progress: day / totalDays };
};

const SectionTitle = ({ children }: { children: React.ReactNode }) => (
  <h2 className="text-sm tracking-widest uppercase mb-4">{children}</h2>
);

const Cut = () => {
  const status = getStatus();

  return (
    <Page>
      <div className="flex flex-col gap-14 max-w-4xl mx-auto">
        <div>
          <PageHeading
            title="My Cut"
            subtitle={`${formatDate(startDate, false)} – ${formatDate(endDate)}, or until I hit my goal weight.`}
          />
          <p className="border-2 border-black p-6 font-light text-lg">
            {intro}
          </p>
        </div>

        <section>
          <SectionTitle>Plan</SectionTitle>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {[
              {
                label: 'Calories / day',
                value: `${calories.min.toLocaleString()}–${calories.max.toLocaleString()}`,
              },
              { label: 'Start', value: formatDate(startDate) },
              { label: 'End', value: formatDate(endDate) },
              { label: 'Status', value: status.label },
            ].map((stat) => (
              <div key={stat.label} className="border-2 border-black p-4">
                <div className="text-xl sm:text-2xl font-light tabular-nums">
                  {stat.value}
                </div>
                <div className="text-xs tracking-widest uppercase text-neutral-500 mt-1">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
          {status.progress > 0 && (
            <div
              className="h-2 border-2 border-black mt-4"
              role="progressbar"
              aria-label="Cut progress"
              aria-valuenow={Math.round(status.progress * 100)}
              aria-valuemin={0}
              aria-valuemax={100}
            >
              <div
                className="h-full bg-black"
                style={{ width: `${status.progress * 100}%` }}
              />
            </div>
          )}
        </section>

        {meals.length > 0 && (
          <section>
            <SectionTitle>Meals</SectionTitle>
            <div className="border-2 border-black divide-y divide-neutral-200">
              {meals.map((meal) => (
                <div
                  key={meal.name}
                  className="p-4 flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-6"
                >
                  <div className="sm:w-28 text-xs tracking-widest uppercase text-neutral-500">
                    {meal.name}
                  </div>
                  <div className="flex-1">{meal.food}</div>
                  {meal.recipe && (
                    <Link
                      to={`/projects/recipes/${meal.recipe}`}
                      className="text-sm underline underline-offset-4 hover:opacity-50"
                    >
                      Recipe
                    </Link>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        <section>
          <SectionTitle>Staples</SectionTitle>
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-4">
            {staples.map((group) => (
              <div
                key={group.title}
                className="border-2 border-black mb-4 break-inside-avoid"
              >
                <h3 className="text-xs tracking-widest uppercase px-4 py-2 border-b-2 border-black">
                  {group.title}
                </h3>
                <ul className="divide-y divide-neutral-200">
                  {group.items.map((staple) => {
                    const content = (
                      <>
                        <span className="flex-1">
                          {staple.name}
                          {staple.info && (
                            <span className="block text-xs font-light text-neutral-500 group-hover:text-neutral-300">
                              {staple.info}
                            </span>
                          )}
                        </span>
                        {staple.link && (
                          <FontAwesomeIcon
                            icon="arrow-up-right-from-square"
                            className="text-xs"
                          />
                        )}
                      </>
                    );
                    const className = clsx(
                      'px-4 py-2 flex items-center gap-3 text-sm',
                      staple.link &&
                        'group hover:bg-black hover:text-white transition-colors',
                    );
                    return (
                      <li key={staple.name}>
                        {staple.link ? (
                          <a
                            href={staple.link}
                            target="_blank"
                            rel="noreferrer"
                            className={className}
                          >
                            {content}
                          </a>
                        ) : (
                          <div className={className}>{content}</div>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section>
          <SectionTitle>Log</SectionTitle>
          {log.length === 0 ? (
            <p className="font-light text-neutral-500">
              Nothing yet. Updates start {formatDate(startDate)}.
            </p>
          ) : (
            <div className="flex flex-col gap-6">
              {log.map((entry) => (
                <div key={entry.date} className="border-l-2 border-black pl-4">
                  <div className="text-xs tracking-widest uppercase text-neutral-500">
                    {formatDate(entry.date)}
                  </div>
                  <p className="mt-1">{entry.note}</p>
                  {entry.avgCalories && (
                    <p className="font-light text-sm text-neutral-500 mt-1 tabular-nums">
                      Avg {entry.avgCalories.toLocaleString()} cal/day
                    </p>
                  )}
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </Page>
  );
};

export default Cut;
