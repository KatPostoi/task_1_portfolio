import { useHomeSectionAnchor } from './useHomeSectionAnchor';
import { MainWrapper } from '../components/layout/MainWrapper';
import { InformationAboutMe } from '../components/home/InformationAboutMe';
import { EducationWrapper } from '../components/home/EducationWrapper';
import { SkillsWrapper } from '../components/home/SkillsWrapper';
import { CultureOfWork } from '../components/home/CultureOfWork';
import { WorkWrapper } from '../components/home/WorkWrapper';
import { Contacts } from '../components/shared/Contacts';
import './home-page.css';
import { ScrollToTopButton } from '../components/shared/ScrollToTopButton';

export const HomePage = () => {
  useHomeSectionAnchor();
  return (
    <div>
      <title>Екатерина Постой — Brand Designer</title>
      <meta name="description" content="Портфолио Екатерины Постой: визуальные системы брендов, логотипы, гайдлайны и макеты. Образование, навыки и избранные проекты." />
      <MainWrapper>
        <InformationAboutMe />
        <EducationWrapper />
        <SkillsWrapper />
        <CultureOfWork />
        <div className="home-page__work-and-contacts">
          <WorkWrapper />
          <Contacts />
        </div>
      </MainWrapper>
      <ScrollToTopButton />
    </div>
  );
};
