import { PROJECTS } from '../../data/projects';
import { ProjectPageLayout } from '../../components/layout/ProjectPageLayout';

export const NebonsPage = () => {
  return (
    <ProjectPageLayout project={PROJECTS['nebons-007']}>
      <p className="project-page__placeholder">Подробное описание проекта скоро появится.</p>
    </ProjectPageLayout>
  );
};
