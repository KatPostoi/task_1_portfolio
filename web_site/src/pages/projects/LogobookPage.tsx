import { PROJECTS } from '../../data/projects';
import { ProjectPageLayout } from '../../components/layout/ProjectPageLayout';
import { ScrollToTopButton } from '../../components/shared/ScrollToTopButton';
import { LogobookContent, LogobookCover } from './logobook';

export const LogobookPage = () => (
  <>
    <ProjectPageLayout project={PROJECTS.logobook} className="logobook-page" header={<LogobookCover />}>
      <LogobookContent />
    </ProjectPageLayout>
    <ScrollToTopButton />
  </>
);
