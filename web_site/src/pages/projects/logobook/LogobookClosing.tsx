import { LogobookImage, PlacedImage } from './LogobookImage';
import { CLOSING_IMAGES } from './logobook.data';

export const LogobookClosing = () => (
  <div className="logobook-cover logobook-closing" data-logobook-block="closing" aria-label="Задняя обложка логобука">
    <LogobookImage asset="closing-texture" alt="" className="logobook-texture" />
    <div className="logobook-cover__sheet">
      <time className="logobook-closing__year" dateTime="2026">2026</time>
      <div className="logobook-mosaic" aria-hidden="true">
        {CLOSING_IMAGES.map((image) => <PlacedImage image={image} key={image.asset} />)}
      </div>
    </div>
  </div>
);
