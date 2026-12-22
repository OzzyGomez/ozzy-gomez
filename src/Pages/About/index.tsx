import React from 'react';
import { IconProp } from '@fortawesome/fontawesome-svg-core';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import clsx from 'clsx';
import Page from '../../Components/Page';
import PageHeading from '../../Components/PageHeading';
import Button from '../../Components/Button';
import ImageCard from '../../Components/ImageCard';
import ChicagoImage from '../../Assets/chicagodowntownchristmas.jpg';
import BeachImage from '../../Assets/beach.jpg';
import LakeRunImage from '../../Assets/lake-run.jpeg';

type Tag = { icon: IconProp; label: string };

const makes: Tag[] = [
  { icon: 'code', label: 'Apps' },
  { icon: 'video', label: 'Videos' },
  { icon: 'palette', label: 'Art' },
];

const interests: Tag[] = [
  { icon: 'dumbbell', label: 'Fitness' },
  { icon: 'person-running', label: 'Running' },
  { icon: 'camera', label: 'Photography' },
  { icon: 'video', label: 'Filmmaking' },
  { icon: 'film', label: 'Watching films' },
  { icon: 'bread-slice', label: 'Baking' },
  { icon: 'shirt', label: 'Fashion' },
  { icon: 'palette', label: 'Art' },
];

const TagGroup = ({ title, tags }: { title: string; tags: Tag[] }) => (
  <div>
    <h2 className="text-sm tracking-widest uppercase mb-3">{title}</h2>
    <div className="flex flex-wrap gap-2">
      {tags.map((tag) => (
        <span
          key={tag.label}
          className="border-2 border-black px-3 py-1.5 flex items-center gap-2 font-light"
        >
          <FontAwesomeIcon icon={tag.icon} fixedWidth />
          {tag.label}
        </span>
      ))}
    </div>
  </div>
);

const stack = [
  {
    image: LakeRunImage,
    className: '-rotate-6 -translate-x-10 sm:-translate-x-16',
  },
  { image: BeachImage, className: 'rotate-6 translate-x-10 sm:translate-x-16' },
  { image: ChicagoImage, className: '-rotate-2' },
];

const About = () => {
  return (
    <Page>
      <PageHeading title="About" />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
        <div className="flex flex-col gap-8">
          <div>
            <p className="text-2xl font-light">I'm Ozzy.</p>
            <p className="mt-2 font-light text-lg text-neutral-600">
              I'm from Chicago. I'm a software engineer, and I make videos, apps
              and art.
            </p>
          </div>

          <TagGroup title="I make" tags={makes} />
          <TagGroup title="I'm into" tags={interests} />

          <div className="flex gap-2">
            <Button size="sm" to="/photos">
              See photos
            </Button>
            <Button size="sm" to="/contact">
              Get in touch
            </Button>
          </div>
        </div>

        <div className="relative h-80 sm:h-[30rem] flex items-center justify-center">
          {stack.map((card) => (
            <div
              key={card.image}
              className={clsx(
                'absolute w-48 sm:w-64 transition-all duration-300 hover:z-10 hover:scale-105 hover:rotate-0',
                card.className,
              )}
            >
              <ImageCard
                to="/photos"
                image={card.image}
                aspectRatio={4 / 5}
                className="shadow-xl hover:shadow-2xl"
              />
            </div>
          ))}
        </div>
      </div>
    </Page>
  );
};

export default About;
