import { PROJECTS } from '../../data/projects';
import { ProjectPageLayout } from '../../components/layout/ProjectPageLayout';
import { ScrollToTopButton } from '../../components/shared/ScrollToTopButton';
import { NebonsContent } from './nebons';

export const NebonsPage = () => (
  <>
    <ProjectPageLayout project={PROJECTS['nebons-007']} className="nebons-page">
      <NebonsContent />
    </ProjectPageLayout>
    <ScrollToTopButton />
  </>
);
