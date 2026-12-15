import { LogobookImage } from './LogobookImage';
import { LogobookLeaf, LogobookSpread } from './LogobookSpread';
import type { LogobookAssetId } from './logobook.assets';

const audience: readonly { asset: LogobookAssetId; alt: string }[] = [
  { asset: 'audience-couple', alt: 'Пара за столиком в кафе' },
  { asset: 'audience-older-couple', alt: 'Пожилая пара в кафе' },
  { asset: 'audience-glasses', alt: 'Молодой мужчина в очках и светлом свитере' },
  { asset: 'audience-suited-man', alt: 'Мужчина с чашкой кофе за уличным столиком' },
  { asset: 'audience-green-outfit', alt: 'Девушка в зелёной рубашке и джинсах' },
  { asset: 'audience-red-outfit', alt: 'Девушка в красном свитере' },
];
const moodboard = [
  { asset: 'moodboard-information', caption: '// информация', alt: 'Красный интерьер кофейни и винтажная мебель' },
  { asset: 'moodboard-style', caption: '// стиль', alt: 'Высокий зал с хрустальными люстрами' },
  { asset: 'moodboard-cuisine', caption: '// кухня', alt: 'Разнообразные блюда на сервированном столе' },
  { asset: 'moodboard-artistry', caption: '// артистизм', alt: 'Кофе и завтрак на декоративной посуде кафе Arfe' },
] as const;

export const ArfeResearchSpread = () => (
  <LogobookSpread id="arfe-research" labelledBy="logobook-arfe-research-title">
    <LogobookLeaf assignment="Задание 3">
      <div className="logobook-research-panel">
        <div className="logobook-concept">
          <h2 id="logobook-arfe-research-title">/ концепция заведения</h2>
          <p>Кофейня «Arfe» - это уютное место с высокими окнами, хру&shy;стальными люстрами и винтажной мебелью. Здесь можно по&shy;завтракать, пообедать или провести время в компании друзей.</p>
        </div>
        <ul className="logobook-audience" aria-label="Целевая аудитория Arfe">
          {audience.map((photo) => <li key={photo.asset}><LogobookImage {...photo} /></li>)}
        </ul>
        <p className="logobook-audience-caption">// целевая аудитория</p>
      </div>
    </LogobookLeaf>
    <LogobookLeaf assignment="Задание 3">
      <div className="logobook-research-panel">
        <h3>/ мудборд</h3>
        <div className="logobook-moodboard">
          {[[moodboard[0], moodboard[2]], [moodboard[1], moodboard[3]]].map(column => (
            <div className="logobook-moodboard__column" key={column[0].asset}>
              {column.map(item => (
                <figure className={item.asset === 'moodboard-style' ? 'logobook-moodboard__narrow' : undefined} key={item.asset}>
                  <LogobookImage asset={item.asset} alt={item.alt} />
                  <figcaption>{item.caption}</figcaption>
                </figure>
              ))}
            </div>
          ))}
        </div>
      </div>
    </LogobookLeaf>
  </LogobookSpread>
);
