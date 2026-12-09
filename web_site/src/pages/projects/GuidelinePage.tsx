import { PROJECTS } from '../../data/projects';
import { ProjectPageLayout } from '../../components/layout/ProjectPageLayout';
import { ScrollToTopButton } from '../../components/shared/ScrollToTopButton';
import { GuidelineDocument } from './guideline';

export const GuidelinePage = () => (
  <>
    <ProjectPageLayout project={PROJECTS.guideline} className="guideline-page">
      <GuidelineDocument />
    </ProjectPageLayout>
    <ScrollToTopButton />
  </>
);
