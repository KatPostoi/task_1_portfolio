import { HomePage } from './pages/HomePage';
import { PROJECTS } from './data/projects';
import { NotFoundPage } from './pages/NotFoundPage';
import { BrandbookPage } from './pages/projects/BrandbookPage';
import { BrrroPage } from './pages/projects/BrrroPage';
import { LogobookPage } from './pages/projects/LogobookPage';
import { LogopediyaPage } from './pages/projects/LogopediyaPage';
import { NebonsPage } from './pages/projects/NebonsPage';

const App = () => {
  const path = window.location.pathname.replace(/\/+$/, '') || '/';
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

    case PROJECTS.brandbook.path: {
      return <BrandbookPage />;
    }

    case PROJECTS.logopediya.path: {
      return <LogopediyaPage />;
    }

    default:
      return <NotFoundPage />;
  }
};

export default App;
