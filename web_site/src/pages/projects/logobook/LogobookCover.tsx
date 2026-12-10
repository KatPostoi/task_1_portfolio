import { LogobookImage } from './LogobookImage';

export const LogobookCover = () => (
  <div className="logobook-cover" data-logobook-block="cover" id="logobook-cover">
    <LogobookImage asset="cover-texture" alt="" className="logobook-texture" eager />
    <div className="logobook-cover__sheet">
      <h1 className="logobook-cover__title" aria-label="LOGOFOLIO — Проект «Логобук»">LOGOFOLIO</h1>
      <div className="logobook-cover__credits">
        <p className="logobook-cover__subtitle">КОЛЛЕКЦИЯ РАЗРАБОТАННЫХ{' '}<br />ЛОГОТИПОВ И ЭМБЛЕМ</p>
        <time dateTime="2026">2026</time>
        <p className="logobook-cover__author">Постой Екатерина Евгеньевна</p>
      </div>
    </div>
  </div>
);
