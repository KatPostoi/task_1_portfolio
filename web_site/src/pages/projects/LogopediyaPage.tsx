import { PROJECTS } from '../../data/projects';
import { ProjectPageLayout } from '../../components/layout/ProjectPageLayout';

export const LogopediyaPage = () => {
  return (
    <ProjectPageLayout project={PROJECTS['logopediya']}>
      <p className="project-page__placeholder">Подробное описание проекта скоро появится.</p>
    </ProjectPageLayout>
  );
};
