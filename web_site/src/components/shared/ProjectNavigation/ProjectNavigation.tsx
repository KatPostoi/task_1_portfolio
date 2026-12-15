import { PROJECT_ORDER, PROJECTS, type ProjectMetadata } from '../../../data/projects';
import { withBasePath } from '../../../utils/app-paths';
import './project-navigation.css';

type ProjectNavigationProps = {
  project: ProjectMetadata;
  position: 'top' | 'bottom';
};

export const ProjectNavigation = ({ project, position }: ProjectNavigationProps) => {
  const index = PROJECT_ORDER.findIndex(id => PROJECTS[id].path === project.path);
  if (index < 0) return null;
  const previous = PROJECTS[PROJECT_ORDER[(index + PROJECT_ORDER.length - 1) % PROJECT_ORDER.length]];
  const next = PROJECTS[PROJECT_ORDER[(index + 1) % PROJECT_ORDER.length]];

  return (
    <nav className="project-navigation" aria-label={position === 'top' ? 'Переходы в начале проекта' : 'Переходы в конце проекта'}>
      <a className="project-navigation__link" href={withBasePath(previous.path)} rel="prev"
        aria-label={`Предыдущий проект: ${previous.title}`} title={previous.title}>
        <span className="project-navigation__arrow" aria-hidden="true">←</span>
        <span>предыдущий</span>
      </a>
      <a className="project-navigation__link project-navigation__link--next" href={withBasePath(next.path)} rel="next"
        aria-label={`Следующий проект: ${next.title}`} title={next.title}>
        <span>следующий</span>
        <span className="project-navigation__arrow" aria-hidden="true">→</span>
      </a>
    </nav>
  );
};
