import React from 'react';
import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import Page from '../../Components/Page';
import PageHeading from '../../Components/PageHeading';
import { Project, projectGroups } from './constants';

const cardClassName =
  'group border-2 border-black flex flex-col bg-white';

const ProjectCard = ({ project }: { project: Project }) => {
  const content = (
    <>
      <div className="aspect-video sm:aspect-[4/3] overflow-hidden border-b-2 border-black">
        <img
          src={project.image}
          alt=""
          loading="lazy"
          className="w-full h-full object-cover"
        />
      </div>
      <div className="p-4 flex items-start gap-3 flex-1 group-hover:bg-black group-hover:text-white transition-colors">
        <FontAwesomeIcon icon={project.icon} fixedWidth className="mt-1.5" />
        <div className="flex-1">
          <h3 className="text-xl">{project.title}</h3>
          <p className="text-sm font-light text-neutral-500 group-hover:text-neutral-300">
            {project.subtitle}
          </p>
        </div>
        <FontAwesomeIcon
          icon={project.href ? 'arrow-up-right-from-square' : 'arrow-right'}
          size="sm"
          className="mt-2"
          aria-hidden
        />
      </div>
    </>
  );

  return project.href ? (
    <a
      href={project.href}
      target="_blank"
      rel="noreferrer"
      className={cardClassName}
    >
      {content}
    </a>
  ) : (
    <Link to={project.to ?? '/projects'} className={cardClassName}>
      {content}
    </Link>
  );
};

const Projects = () => {
  return (
    <Page>
      <PageHeading title="Projects" subtitle="What I'm working on." />
      <div className="flex flex-col gap-12">
        {projectGroups.map((group) => (
          <section key={group.title}>
            <h2 className="text-sm tracking-widest uppercase mb-4">
              {group.title}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {group.projects.map((project) => (
                <ProjectCard key={project.title} project={project} />
              ))}
            </div>
          </section>
        ))}
      </div>
    </Page>
  );
};

export default Projects;
