import { PROJECTS } from '../../data/projects';
import { ProjectPageLayout } from '../../components/layout/ProjectPageLayout';
import { ScrollToTopButton } from '../../components/shared/ScrollToTopButton';
import { BrrroContent } from './brrro/BrrroContent';

export const BrrroPage = () => (
  <>
    <ProjectPageLayout project={PROJECTS.brrro} className="brrro-page">
      <BrrroContent />
    </ProjectPageLayout>
    <ScrollToTopButton />
  </>
);
