import { MainWrapper } from '../components/layout/MainWrapper';
import { InformationAboutMe } from '../components/home/InformationAboutMe';
import { EducationWrapper } from '../components/home/EducationWrapper';
import { SkillsWrapper } from '../components/home/SkillsWrapper';
import { CultureOfWork } from '../components/home/CultureOfWork';
import { WorkWrapper } from '../components/home/WorkWrapper';
import { Footer } from '../components/home/Footer';
import { ScrollToTopButton } from '../components/shared/ScrollToTopButton';

export const HomePage = () => {
  return (
    <div>
      <title>Екатерина Постой — UX/UI дизайнер</title>
      <meta name="description" content="Портфолио Екатерины Постой: UX/UI-дизайн, сайты и айдентика. Образование, навыки и избранные проекты." />
      <MainWrapper>
        <InformationAboutMe />
        <EducationWrapper />
        <SkillsWrapper />
        <CultureOfWork />
        <WorkWrapper />
        <Footer />
      </MainWrapper>
      <ScrollToTopButton />
    </div>
  );
};
