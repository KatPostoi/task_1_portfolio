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

const ScreenGallery = ({ id, title, assets }: { id: string; title: string; assets: readonly LogopediyaAssetId[] }) => (
  <section className="logopediya-stage logopediya-gallery" aria-labelledby={`${id}-title`}>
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
      <div className="logopediya-collage">
        <div className="logopediya-collage-main"><Screen asset="home" /></div>
        <div className="logopediya-collage-service"><Screen asset="services-speech" /></div>
        <div className="logopediya-collage-teacher"><Screen asset="teacher-2" /></div>
      </div>
    </section>

    <section className="logopediya-stage" aria-labelledby="logopediya-home-title">
      <h2 className="logopediya-section-title" id="logopediya-home-title">Главная страница</h2>
      <div className="logopediya-full-page"><Screen asset="home" /></div>
    </section>

    <section className="logopediya-stage" aria-labelledby="logopediya-services-title">
      <h2 className="logopediya-section-title" id="logopediya-services-title">Наши уроки</h2>
      <div className="logopediya-services">
        <ScreenFigure asset="services-speech" caption="Логопедические занятия" />
        <ScreenFigure asset="services-massage" caption="Логопедический массаж" />
        <ScreenFigure asset="services-school" caption="Подготовка к школе" />
      </div>
    </section>

    <ScreenGallery id="logopediya-booking" title="Записаться на урок" assets={['booking-start', 'booking-menu', 'booking-course', 'booking-time', 'booking-ready']} />
    <ScreenGallery id="logopediya-teacher" title="Ваш педагог" assets={['teacher-1', 'teacher-2', 'teacher-3', 'teacher-4', 'teacher-5']} />
    <ScreenGallery id="logopediya-questions" title="Часто задаваемые вопросы" assets={['faq-1', 'faq-2', 'faq-3', 'faq-4', 'faq-5', 'faq-6', 'faq-7', 'faq-8', 'faq-9']} />

    <section className="logopediya-stage" aria-labelledby="logopediya-details-title">
      <h2 className="logopediya-section-title" id="logopediya-details-title">Интерфейс в деталях</h2>
      <div className="logopediya-pair">
        <ScreenFigure asset="home-expanded" caption="Раскрытые состояния главной страницы" />
        <ScreenFigure asset="menu" caption="Навигация по сайту" />
      </div>
    </section>

    <section className="logopediya-stage" aria-labelledby="logopediya-process-title">
      <h2 className="logopediya-section-title" id="logopediya-process-title">От структуры к интерфейсу</h2>
      <div className="logopediya-process">
        <ScreenFigure asset="wireframes" caption="Wireframes" />
        <ScreenFigure asset="structure" caption="Структура сайта" />
        <ScreenFigure asset="moodboard" caption="Визуальное направление" />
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
