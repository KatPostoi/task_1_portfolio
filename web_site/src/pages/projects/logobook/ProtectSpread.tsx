import { LogobookImage } from './LogobookImage';
import { LogobookLeaf, LogobookSpread } from './LogobookSpread';
import { PROTECT_ART } from './logobook.data';

const associations = [
  { center: 'Перемена', north: 'Изменение', east: 'Поход', south: 'Улучшение', west: 'Погода' },
  { center: 'Костер', north: 'Отдых', east: 'Ночлег', south: 'Природа', west: 'Поход' },
  { center: 'Шаг', north: 'Нога', east: 'Поход', south: 'Действие', west: 'Достижение' },
  { center: 'Замок', north: 'Оснащение', east: 'Цель', south: 'Защита', west: 'Поход' },
];

export const ProtectSpread = () => (
  <LogobookSpread id="protect" labelledBy="logobook-protect-title">
    <LogobookLeaf assignment="Задание 2" className="logobook-study-leaf logobook-protect-study">
      <div className="logobook-study-top">
        <LogobookImage {...PROTECT_ART.construction} className="logobook-construction" />
        <p className="logobook-protect-description">«Protect» - бренд, специ&shy;ализирующийся на про&shy;изводстве одежды, обуви и аксессуаров для актив&shy;ного отдыха, спорта и ту&shy;ризма.</p>
        <h2 className="logobook-study-caption" id="logobook-protect-title">Сюжетный символьный логотип / перемена, шаг, костер, замок</h2>
      </div>
      <div className="logobook-logo-plate"><LogobookImage {...PROTECT_ART.logo} className="logobook-logo" /></div>
    </LogobookLeaf>
    <LogobookLeaf assignment="Задание 2">
      <h3 className="logobook-mockup-caption">/ карта ассоциаций</h3>
      <div className="logobook-associations">
        {associations.map(({ center, ...neighbors }) => (
          <figure className="logobook-association" key={center}>
            <figcaption className="logobook-association__center">{center}</figcaption>
            {Object.entries(neighbors).map(([direction, text]) => <span className={`logobook-association__${direction}`} key={direction}>{text}</span>)}
            {['north', 'east', 'south', 'west'].map((direction) => <span className={`logobook-association__line logobook-association__line--${direction}`} key={direction} aria-hidden="true" />)}
          </figure>
        ))}
      </div>
      <p className="logobook-mockup-caption logobook-protect-mockup-caption">/ mockup</p>
      <div className="logobook-mockups"><LogobookImage {...PROTECT_ART.mockup} /></div>
    </LogobookLeaf>
  </LogobookSpread>
);
