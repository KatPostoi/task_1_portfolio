import { LogobookImage, PlacedImage } from './LogobookImage';
import { LogobookLeaf, LogobookSpread } from './LogobookSpread';
import { COMPOSITION_IMAGES } from './logobook.data';

export const CompositionSpread = () => (
  <LogobookSpread id="composition" labelledBy="logobook-composition-title">
    <LogobookLeaf folioAlign="left" folio={25} tone="composition">
      <h2 className="logobook-composition-title" id="logobook-composition-title">Композиция из заданий</h2>
      <div className="logobook-mosaic" role="img" aria-label="Композиция десяти разработанных знаков: хамелеон, саламандра, лягушка, муравей, жук-олень, стрекоза, Protect, Arfe и два варианта «Чайки»">
        {COMPOSITION_IMAGES.map((image) => <PlacedImage image={image} key={image.asset} />)}
      </div>
    </LogobookLeaf>
    <LogobookLeaf folio={26} tone="texture">
      <LogobookImage asset="composition-texture" alt="" className="logobook-texture logobook-texture--right" />
    </LogobookLeaf>
  </LogobookSpread>
);
