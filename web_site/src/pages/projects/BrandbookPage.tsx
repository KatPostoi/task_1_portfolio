import { PROJECTS } from '../../data/projects';
import { ProjectPageLayout } from '../../components/layout/ProjectPageLayout';

export const BrandbookPage = () => {
  return (
    <ProjectPageLayout project={PROJECTS['brandbook']}>
      <p className="project-page__placeholder">Подробное описание проекта скоро появится.</p>
    </ProjectPageLayout>
  );
};
