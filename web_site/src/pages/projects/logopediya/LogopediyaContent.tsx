import { ProjectImage } from '../../../components/shared/ProjectImage';
import { LOGOPEDIYA_ASSETS, type LogopediyaAssetId } from './logopediya.assets';
import './logopediya.css';

const Screen = ({ asset, eager = false, decorative = false }: { asset: LogopediyaAssetId; eager?: boolean; decorative?: boolean }) => (
  <ProjectImage image={LOGOPEDIYA_ASSETS[asset]} alt={decorative ? '' : LOGOPEDIYA_ASSETS[asset].alt} eager={eager} className="logopediya-screen" />
);

const ScreenFigure = ({ asset, caption }: { asset: LogopediyaAssetId; caption: string }) => (
  <figure className="logopediya-figure">
    <Screen asset={asset} />
    <figcaption>{caption}</figcaption>
  </figure>
);

const ScreenCollage = ({ back, upper, lower, services = false }: { back: LogopediyaAssetId; upper: LogopediyaAssetId; lower: LogopediyaAssetId; services?: boolean }) => (
  <div className={`logopediya-collage${services ? ' logopediya-collage--services' : ''}`}>
    <div className="logopediya-collage-back"><Screen asset={back} /></div>
    <div className="logopediya-collage-upper"><Screen asset={upper} /></div>
    <div className="logopediya-collage-lower"><Screen asset={lower} /></div>
  </div>
);

const ScreenGallery = ({ id, title, assets, unframed = false }: { id: string; title: string; assets: readonly LogopediyaAssetId[]; unframed?: boolean }) => (
  <section className={`logopediya-stage logopediya-gallery${unframed ? ' logopediya-gallery--unframed' : ''}`} aria-labelledby={`${id}-title`}>
    <div className="logopediya-section-heading">
      <h2 id={`${id}-title`}>{title}</h2>
      <p id={`${id}-hint`}>Листайте, чтобы посмотреть все состояния →</p>
    </div>
    <ul className="logopediya-strip" tabIndex={0} aria-labelledby={`${id}-title`} aria-describedby={`${id}-hint`}>
      {assets.map(asset => <li key={asset}><Screen asset={asset} /></li>)}
    </ul>
  </section>
);

export const LogopediyaContent = () => (
  <div className="logopediya-document">
    <section className="logopediya-stage logopediya-hero" aria-labelledby="logopediya-hero-title">
      <div className="logopediya-hero-composition" aria-hidden="true">
        <div className="logopediya-hero-back"><Screen asset="home-expanded" eager decorative /></div>
        <div className="logopediya-hero-front"><Screen asset="home" eager decorative /></div>
      </div>
      <div className="logopediya-hero-caption">
        <p>UX/UI · WEBSITE · 2026</p>
        <h2 id="logopediya-hero-title">ЛОГОПЕДиЯ</h2>
        <p>Студия логопедии и развития речи</p>
      </div>
    </section>

    <section className="logopediya-stage" aria-label="Обзор экранов сайта">
      <ScreenCollage back="home" upper="booking-start" lower="business-card" />
    </section>

    <section className="logopediya-stage" aria-label="Сайт на ноутбуке">
      <div className="logopediya-laptop">
        <div className="logopediya-laptop-display"><Screen asset="laptop-screen" /></div>
        <div className="logopediya-laptop-base" aria-hidden="true" />
      </div>
    </section>

    <section className="logopediya-stage" aria-labelledby="logopediya-home-title">
      <h2 className="logopediya-section-title" id="logopediya-home-title">Главная страница</h2>
      <div className="logopediya-full-page"><Screen asset="home" /></div>
    </section>

    <section className="logopediya-stage" aria-labelledby="logopediya-services-title">
      <h2 className="logopediya-section-title" id="logopediya-services-title">Наши уроки</h2>
      <ScreenCollage back="services-speech" upper="services-massage" lower="services-school" services />
    </section>

    <ScreenGallery id="logopediya-booking" title="Записаться на урок" assets={['booking-start', 'booking-course', 'booking-time', 'booking-ready']} unframed />
    <ScreenGallery id="logopediya-teacher" title="Ваш педагог" assets={['teacher-2', 'teacher-1', 'teacher-3', 'teacher-5']} />
    <ScreenGallery id="logopediya-questions" title="Часто задаваемые вопросы" assets={['faq-1', 'faq-2', 'faq-3', 'faq-4', 'faq-5', 'faq-6', 'faq-7', 'faq-8', 'faq-9']} />

    <section className="logopediya-stage" aria-labelledby="logopediya-details-title">
      <h2 className="logopediya-section-title" id="logopediya-details-title">Интерфейс в деталях</h2>
      <div className="logopediya-pair">
        <ScreenFigure asset="home-expanded" caption="Раскрытые состояния главной страницы" />
        <ScreenFigure asset="menu" caption="Навигация по сайту" />
      </div>
    </section>

    <section className="logopediya-stage" aria-labelledby="logopediya-system-title">
      <h2 className="logopediya-section-title" id="logopediya-system-title">Дизайн-система</h2>
      <div className="logopediya-pair">
        <ScreenFigure asset="colors" caption="Цветовая палитра" />
        <ScreenFigure asset="typography" caption="Типографика" />
      </div>
      <details className="logopediya-components">
        <summary>Компоненты и состояния <span aria-hidden="true">＋</span></summary>
        <Screen asset="components" />
      </details>
    </section>
    <section className="logopediya-closing" aria-label="Завершение проекта">
      <p>ЛОГОПЕДиЯ</p>
      <p>Развиваем речь, открываем мир!</p>
    </section>
  </div>
);
