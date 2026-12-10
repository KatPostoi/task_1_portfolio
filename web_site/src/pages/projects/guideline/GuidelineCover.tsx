import { GuidelineArtwork } from './GuidelineArtwork';
import { GuidelineLabel } from './GuidelineText';
import { ARTWORK } from './guideline.data';

export const GuidelineCover = () => (
  <div className="guideline-cover" data-guideline-block="cover" aria-label="Обложка гайдлайна студии «ЛОГОПЕДиЯ»">
    <div className="guideline-cover__sheet">
      <GuidelineArtwork artwork={ARTWORK['cover-outline']} eager />
      <GuidelineArtwork artwork={ARTWORK['cover-icon']} />
      <GuidelineLabel top={41.719} left={34.016} width={280} className="guideline-cover__credit">Постой Екатерина Евгеньевна</GuidelineLabel>
      <GuidelineLabel top={41.719} left={512.986} width={48} className="guideline-cover__credit"><time dateTime="2026">2026</time></GuidelineLabel>
      <GuidelineLabel top={424.497} left={140} width={303} className="guideline-cover__subtitle">студия логопедии и развития речи</GuidelineLabel>
      <GuidelineLabel top={487.374} left={197.471} width={300} className="guideline-cover__name">ЛОГОПЕДиЯ</GuidelineLabel>
    </div>
  </div>
);

export const GuidelineClosing = () => (
  <div className="guideline-cover guideline-closing" data-guideline-block="closing" aria-label="Задняя обложка гайдлайна">
    <div className="guideline-cover__sheet">
      <GuidelineArtwork artwork={ARTWORK['closing-logo']} />
    </div>
  </div>
);
