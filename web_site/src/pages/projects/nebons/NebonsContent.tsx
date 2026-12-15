import { ProjectImage } from '../../../components/shared/ProjectImage';
import fontLicense from '../../../assets/fonts/nebons/OFL.txt?url';
import { NEBONS_ASSETS, type NebonsAssetId } from './nebons.assets';
import './nebons.css';

type ArtworkProps = { asset: NebonsAssetId; alt: string; className: string; eager?: boolean };
const Artwork = ({ asset, ...props }: ArtworkProps) => <ProjectImage image={NEBONS_ASSETS[asset]} {...props} />;

export const NebonsContent = () => (
  <div className="nebons-document">
    <link rel="license" href={fontLicense} />
    <div className="nebons-stripe" aria-hidden="true" />
    <section className="nebons-section nebons-intro-group" aria-labelledby="nebons-title">
      <h2 className="nebons-title" id="nebons-title" lang="en">DIFFERENT EXTENSIONS</h2>
      <div className="nebons-designs">
        <section aria-label="Дизайн сайта" data-nebons-block="website">
          <div className="nebons-stage">
            <figure className="nebons-card nebons-website">
              <Artwork asset="desktop-monitor" alt="Главная страница Nebons.007 на мониторе: буровые работы и навигация по разделам" className="nebons-monitor" eager />
              <figcaption className="nebons-caption" lang="en">Website design</figcaption>
            </figure>
          </div>
        </section>
        <section aria-label="Мобильная версия сайта" data-nebons-block="mobile">
          <div className="nebons-stage">
            <figure className="nebons-card nebons-mobile-card">
              <div className="nebons-phone-pair">
                <Artwork asset="contact-phone" alt="Контактная информация Nebons.007 в мобильной версии сайта" className="nebons-contact-phone" />
                <Artwork asset="faq-phone" alt="Вопросы и ответы о буровых работах в мобильной версии" className="nebons-faq-phone" />
              </div>
              <figcaption className="nebons-caption" lang="en">Mobile app design</figcaption>
            </figure>
          </div>
        </section>
      </div>
    </section>
    <section className="nebons-section" aria-label="Дизайн страниц и иллюстрации" data-nebons-block="pages">
      <div className="nebons-stage nebons-pages">
        <div className="nebons-card nebons-pages-card">
          <Artwork asset="house-illustration" alt="" className="nebons-house" />
          <div className="nebons-page-stack">
            <Artwork asset="home-page" alt="Дизайн главной страницы Nebons.007" className="nebons-home-page" />
            <Artwork asset="news-page" alt="Дизайн страницы новостей о буровых установках" className="nebons-news-page" />
            <Artwork asset="contact-page" alt="Дизайн страницы контактов и формы обратной связи" className="nebons-contact-page" />
          </div>
        </div>
        <Artwork asset="workers-illustration" alt="" className="nebons-workers" />
      </div>
    </section>
    <section className="nebons-lineup" aria-label="Примеры мобильных экранов" data-nebons-block="lineup">
      <Artwork asset="phone-lineup" alt="Четыре мобильных экрана: контакты, новости, вопросы и презентация бурения" className="nebons-phone-lineup" />
    </section>
    <section className="nebons-section" aria-label="Сайт на ноутбуке и телефоне" data-nebons-block="responsive">
      <div className="nebons-stage nebons-responsive">
        <div className="nebons-card nebons-responsive-card">
          <Artwork asset="laptop" alt="Страница вопросов и ответов Nebons.007 на ноутбуке" className="nebons-laptop" />
          <Artwork asset="drilling-phone" alt="Ответы на вопросы о бурении и авторская иллюстрация на телефоне" className="nebons-drilling-phone" />
        </div>
      </div>
    </section>
    <section className="nebons-section" aria-label="Галерея, партнёры и видео" data-nebons-block="gallery">
      <div className="nebons-stage nebons-gallery">
        <div className="nebons-card nebons-gallery-card">
          <div className="nebons-gallery-artwork">
            <Artwork asset="questions-screen" alt="Мобильная страница вопросов о горизонтальном бурении" className="nebons-questions-screen" />
            <Artwork asset="gallery-phone" alt="Фотогалерея выполненных буровых работ на телефоне" className="nebons-gallery-phone" />
            <Artwork asset="partners-screen" alt="Мобильный экран с партнёрами Nebons.007" className="nebons-partners-screen" />
            <Artwork asset="video-screen" alt="Мобильная страница с видеопрезентациями бурового оборудования" className="nebons-video-screen" />
          </div>
        </div>
        <Artwork asset="pencil-illustration" alt="" className="nebons-pencil" />
      </div>
    </section>
    <div className="nebons-stripe" aria-hidden="true" />
  </div>
);
