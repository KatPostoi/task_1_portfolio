import { PROJECTS } from '../../data/projects';
import { ProjectPageLayout } from '../../components/layout/ProjectPageLayout';

export const BrrroPage = () => {
  return (
    <ProjectPageLayout project={PROJECTS['brrro']}>
      <p className="project-page__placeholder">Подробное описание проекта скоро появится.</p>
    </ProjectPageLayout>
  );
};
