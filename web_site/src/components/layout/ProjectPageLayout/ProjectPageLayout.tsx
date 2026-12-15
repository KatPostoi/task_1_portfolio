import type { ReactNode } from 'react';
import type { ProjectMetadata } from '../../../data/projects';
import { Contacts } from '../../shared/Contacts';
import { ProjectNavigation } from '../../shared/ProjectNavigation';
import './project-page-layout.css';

type ProjectPageLayoutProps = {
  project: ProjectMetadata;
  children: ReactNode;
  className?: string;
};

export const ProjectPageLayout = ({ project, children, className }: ProjectPageLayoutProps) => {
  return (
    <>
      <ProjectNavigation project={project} position="top" />
      <main className={['project-page', className].filter(Boolean).join(' ')} aria-labelledby="project-title">
        <title>{`${project.title} — Екатерина Постой`}</title>
        <meta name="description" content={project.description} />
        <div className="project-page__content">{children}</div>
      </main>
      <ProjectNavigation project={project} position="bottom" />
      <Contacts />
    </>
  );
};
