import type { ReactNode } from 'react';
import type { ProjectMetadata } from '../../../data/projects';
import './project-page-layout.css';

type ProjectPageLayoutProps = {
  project: ProjectMetadata;
  children: ReactNode;
};

export const ProjectPageLayout = ({ project, children }: ProjectPageLayoutProps) => {
  return (
    <main className="project-page">
      <title>{`${project.title} — Екатерина Постой`}</title>
      <meta name="description" content={project.description} />
      <a className="project-page__back-link" href="/">
        ← На главную
      </a>
      <header className="project-page__header">
        <h1 className="project-page__title">{project.title}</h1>
      </header>
      <div className="project-page__content">{children}</div>
    </main>
  );
};
