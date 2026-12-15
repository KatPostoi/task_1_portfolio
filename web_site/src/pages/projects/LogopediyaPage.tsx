import { PROJECTS } from '../../data/projects';
import { ProjectPageLayout } from '../../components/layout/ProjectPageLayout';
import { ScrollToTopButton } from '../../components/shared/ScrollToTopButton';
import { LogopediyaContent } from './logopediya/LogopediyaContent';

export const LogopediyaPage = () => (
  <>
    <ProjectPageLayout project={PROJECTS.logopediya} className="logopediya-page">
      <LogopediyaContent />
    </ProjectPageLayout>
    <ScrollToTopButton />
  </>
);
