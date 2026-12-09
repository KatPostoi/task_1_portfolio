import { PROJECTS } from '../../data/projects';
import { ProjectPageLayout } from '../../components/layout/ProjectPageLayout';

export const GuidelinePage = () => {
  return (
    <ProjectPageLayout project={PROJECTS['guideline']}>
      <p className="project-page__placeholder">Подробное описание проекта скоро появится.</p>
    </ProjectPageLayout>
  );
};
