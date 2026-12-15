import { PROJECT_ORDER, PROJECTS, type ProjectMetadata } from '../../../data/projects';
import { withBasePath } from '../../../utils/app-paths';
import './project-navigation.css';

type ProjectNavigationProps = {
  project: ProjectMetadata;
  position: 'top' | 'bottom';
};

const NavigationArrow = ({ next = false }: { next?: boolean }) => (
  <svg className={`project-navigation__arrow${next ? ' project-navigation__arrow--next' : ''}`}
    viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false">
    <path d="M21 12H3M10 5l-7 7 7 7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const ProjectNavigation = ({ project, position }: ProjectNavigationProps) => {
  const index = PROJECT_ORDER.findIndex(id => PROJECTS[id].path === project.path);
  if (index < 0) return null;
  const previous = PROJECTS[PROJECT_ORDER[(index + PROJECT_ORDER.length - 1) % PROJECT_ORDER.length]];
  const next = PROJECTS[PROJECT_ORDER[(index + 1) % PROJECT_ORDER.length]];

  return (
    <nav className={`project-navigation project-navigation--${position}`} aria-label={position === 'top' ? 'Переходы в начале проекта' : 'Переходы в конце проекта'}>
      <a className="project-navigation__link" href={withBasePath(previous.path)} rel="prev"
        aria-label={`Предыдущий проект: ${previous.title}`} title={previous.title}>
        <NavigationArrow />
        <span>предыдущий</span>
      </a>
      <a className="project-navigation__link project-navigation__link--next" href={withBasePath(next.path)} rel="next"
        aria-label={`Следующий проект: ${next.title}`} title={next.title}>
        <span>следующий</span>
        <NavigationArrow next />
      </a>
    </nav>
  );
};
