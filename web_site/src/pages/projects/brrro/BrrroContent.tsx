import { ProjectImage } from '../../../components/shared/ProjectImage';
import { BRRRO_IMAGES } from './brrro.assets';
import { BrrroMotion } from './BrrroMotion';
import './brrro.css';

type WindowView = 'full' | 'hero' | 'catalog' | 'categories' | 'footer';

const BrowserWindow = ({ view = 'full', alt }: { view?: WindowView; alt: string }) => (
  <div className={`brrro-window brrro-window--${view}`}>
    <div className="brrro-window-bar" aria-hidden="true"><span /><span /><span /><p>BRRRO®</p></div>
    <div className="brrro-window-viewport">
      <ProjectImage image={BRRRO_IMAGES.indexPage} alt={alt} className="brrro-image" />
    </div>
  </div>
);

const qualities = ['BRRRO®', 'характер', 'на каждый день', 'прогулки', 'комфорт', 'цвет', 'вместе', 'BRRRO®', 'движение', 'для тебя и твоего', 'надёжность', 'дружба'];
const palette = [
  { name: 'Лавандовый', hex: '#A07FB8', className: 'lavender' },
  { name: 'Жёлтый', hex: '#FFC83F', className: 'yellow' },
  { name: 'Серый', hex: '#B1B1B1', className: 'gray' },
  { name: 'Чёрный', hex: '#000000', className: 'black' },
] as const;

export const BrrroContent = () => (
  <div className="brrro-document">
    <section className="brrro-hero" aria-label="Обложка BRRRO">
      <div className="brrro-cover">
        <div className="brrro-cover-art">
          <ProjectImage image={BRRRO_IMAGES.cover} alt="BRRRO — бренд амуниции для собак. Логотип и описание бренда" className="brrro-image" eager />
        </div>
        <p className="brrro-cover-description">BRRRO® — бренд амуниции для собак. Делаем контакт собаки и человека комфортным, радостным и безопасным.</p>
        <div className="brrro-cover-motion"><BrrroMotion /></div>
      </div>
    </section>

    <section className="brrro-stage brrro-intro" aria-labelledby="brrro-about-title">
      <div className="brrro-intro-heading">
        <h2 className="brrro-title" id="brrro-about-title">Для тебя<br />и твоего BRRRO</h2>
        <div className="brrro-intro-copy">
          <p>BRRRO® — бренд амуниции для собак. Качественные осмысленные продукты, которые делают контакт собаки и человека комфортным, радостным и безопасным.</p>
          <dl className="brrro-facts">
            <div><dt>Проект</dt><dd>Редизайн сайта</dd></div>
            <div><dt>Направление</dt><dd>UX/UI, анимация, иконки</dd></div>
            <div><dt>Год</dt><dd>2024</dd></div>
          </dl>
        </div>
      </div>
      <BrowserWindow alt="Полный макет главной страницы BRRRO: первый экран, товары, категории и контакты" />
    </section>

    <section className="brrro-stage brrro-features" aria-labelledby="brrro-features-title">
      <div className="brrro-section-heading">
        <h2 className="brrro-title" id="brrro-features-title">Характер<br />в каждой детали</h2>
        <p>Выразительная графика и простая навигация объединяют историю бренда и каталог амуниции.</p>
      </div>
      <ol className="brrro-feature-list">
        <li><span>01</span><h3>Знакомство</h3><p>Первый экран с логотипом и анимацией задаёт настроение бренда.</p></li>
        <li><span>02</span><h3>Выбор</h3><p>Товары собраны в наглядную сетку, категории всегда рядом.</p></li>
        <li><span>03</span><h3>Детали</h3><p>Крупные фотографии показывают цвет, форму и характер каждого аксессуара.</p></li>
      </ol>
    </section>

    <section className="brrro-stage brrro-catalog" aria-labelledby="brrro-catalog-title">
      <div className="brrro-section-heading">
        <h2 className="brrro-title" id="brrro-catalog-title">Всё для прогулок</h2>
        <p>Шлейки, ошейники, поводки и любимые мячики — в одном пространстве.</p>
      </div>
      <div className="brrro-catalog-layout">
        <BrowserWindow view="catalog" alt="Каталог BRRRO: сетка товаров и категории аксессуаров" />
        <BrowserWindow view="categories" alt="Крупный план категорий: шлейки, перестёжки, ошейники и шнурки" />
      </div>
    </section>

    <section className="brrro-mockups" aria-label="Сайт BRRRO на ноутбуках">
      <ProjectImage image={BRRRO_IMAGES.laptopMockups} alt="Сайт BRRRO на экранах трёх ноутбуков на жёлтом и лавандовых пьедесталах" className="brrro-image" />
    </section>

    <section className="brrro-stage brrro-tags" aria-labelledby="brrro-tags-title">
      <h2 className="brrro-title" id="brrro-tags-title">Не просто амуниция</h2>
      <p>Маленькие вещи для большой дружбы.</p>
      <ul className="brrro-tag-field" aria-label="Характер BRRRO">
        {qualities.map((quality, index) => <li key={`${quality}-${index}`}>{quality}</li>)}
      </ul>
    </section>

    <section className="brrro-stage brrro-style" aria-labelledby="brrro-style-title">
      <div className="brrro-section-heading">
        <h2 className="brrro-title" id="brrro-style-title">Цвет и характер</h2>
        <p>Спокойный серый фон, контрастный чёрный и яркие акценты из визуального языка BRRRO.</p>
      </div>
      <ul className="brrro-palette" aria-label="Цвета проекта">
        {palette.map(color => <li className={`brrro-swatch brrro-swatch--${color.className}`} key={color.hex}><span>{color.name}</span><span>{color.hex}</span></li>)}
      </ul>
    </section>

    <section className="brrro-stage brrro-details" aria-labelledby="brrro-details-title">
      <div className="brrro-section-heading">
        <h2 className="brrro-title" id="brrro-details-title">Интерфейс в деталях</h2>
        <p>Скруглённые карточки, крупные изображения и лаконичные элементы навигации.</p>
      </div>
      <div className="brrro-screen-collage">
        <BrowserWindow view="hero" alt="Первый экран сайта BRRRO с поиском, логотипом и иллюстрацией собаки" />
        <BrowserWindow view="catalog" alt="Карточки аксессуаров BRRRO в каталоге" />
        <BrowserWindow view="footer" alt="Нижняя часть макета BRRRO: информация о магазине и контакты" />
      </div>
    </section>

    <section className="brrro-stage brrro-closing" aria-labelledby="brrro-closing-title">
      <p className="brrro-wordmark" aria-hidden="true">BRRRO®</p>
      <h2 className="brrro-title" id="brrro-closing-title">Спасибо<br />за просмотр!</h2>
    </section>
  </div>
);
