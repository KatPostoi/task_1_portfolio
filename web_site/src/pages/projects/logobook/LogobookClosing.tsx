import { LogobookImage } from './LogobookImage';
import { CLOSING_IMAGES } from './logobook.data';

export const LogobookClosing = () => (
  <div className="logobook-cover logobook-closing" data-logobook-block="closing" aria-label="Задняя обложка логобука">
    <LogobookImage asset="closing-texture" alt="" className="logobook-texture" />
    <div className="logobook-mosaic" aria-hidden="true">
      {CLOSING_IMAGES.map(image => (
        <div className="logobook-mosaic__cell" key={image.asset}>
          <LogobookImage asset={image.asset} alt={image.alt} className="logobook-mosaic__image" />
        </div>
      ))}
    </div>
  </div>
);
