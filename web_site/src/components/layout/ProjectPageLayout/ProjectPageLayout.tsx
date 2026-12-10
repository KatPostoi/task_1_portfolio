import type { ReactNode } from 'react';
import type { ProjectMetadata } from '../../../data/projects';
import { Contacts } from '../../shared/Contacts';
import './project-page-layout.css';

type ProjectPageLayoutProps = {
  project: ProjectMetadata;
  children: ReactNode;
  className?: string;
  header?: ReactNode;
};

export const ProjectPageLayout = ({ project, children, className, header }: ProjectPageLayoutProps) => {
  return (
    <>
      <main className={['project-page', className].filter(Boolean).join(' ')}>
        <title>{`${project.title} — Екатерина Постой`}</title>
        <meta name="description" content={project.description} />
        <a className="project-page__back-link" href="/">
          ← На главную
        </a>
        <header className="project-page__header">
          {header === undefined ? <h1 className="project-page__title">{project.title}</h1> : header}
        </header>
        <div className="project-page__content">{children}</div>
      </main>
      <Contacts />
    </>
  );
};
