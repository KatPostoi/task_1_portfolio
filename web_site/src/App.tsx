import { SiteHeader } from './components/shared/SiteHeader';
import { HomePage } from './pages/HomePage';
import { PROJECTS } from './data/projects';
import { NotFoundPage } from './pages/NotFoundPage';
import { GuidelinePage } from './pages/projects/GuidelinePage';
import { BrrroPage } from './pages/projects/BrrroPage';
import { LogobookPage } from './pages/projects/LogobookPage';
import { LogopediyaPage } from './pages/projects/LogopediyaPage';
import { NebonsPage } from './pages/projects/NebonsPage';
import { getRoutePath } from './utils/app-paths';

const RouteContent = ({ path }: { path: string | null }) => {
  switch (path) {
    case '/':
    case '/home': {
      return <HomePage />;
    }

    case PROJECTS['nebons-007'].path: {
      return <NebonsPage />;
    }

    case PROJECTS.brrro.path: {
      return <BrrroPage />;
    }

    case PROJECTS.logobook.path: {
      return <LogobookPage />;
    }

    case PROJECTS.guideline.path: {
      return <GuidelinePage />;
    }

    case PROJECTS.logopediya.path: {
      return <LogopediyaPage />;
    }

    default:
      return <NotFoundPage />;
  }
};

const App = () => {
  const path = getRoutePath(window.location.pathname);
  const project = Object.values(PROJECTS).find(item => item.path === path);
  return (
    <>
      <SiteHeader title={project?.title} tags={project?.tags} />
      <RouteContent path={path} />
    </>
  );
};

export default App;
