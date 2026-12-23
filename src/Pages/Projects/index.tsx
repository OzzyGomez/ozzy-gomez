import React from 'react';
import Page from '../../Components/Page';
import PageHeading from '../../Components/PageHeading';
import ImageCard from '../../Components/ImageCard';
import { projects } from './constants';

const Projects = () => {
  return (
    <Page>
      <PageHeading title="Projects" subtitle="What I'm working on." />
      <div className="flex flex-col gap-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {projects.map((project) => (
            <ImageCard
              key={project.title}
              to={project.to}
              href={project.href}
              badge={project.badge}
              image={project.image}
              aspectRatio={4 / 5}
              title={project.title}
              subtitle={project.subtitle}
              className="transition-transform duration-300 hover:-translate-y-1 hover:shadow-2xl"
            />
          ))}
        </div>
      </div>
    </Page>
  );
};

export default Projects;
