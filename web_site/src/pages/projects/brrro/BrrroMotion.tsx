import { useEffect, useRef } from 'react';
import { BRRRO_MOTION } from './brrro.assets';

export const BrrroMotion = () => {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let visible = false;
    let pausedByUser = false;
    const rememberPause = () => { if (visible && !reducedMotion.matches) pausedByUser = true; };
    const rememberPlay = () => { pausedByUser = false; };
    const syncPlayback = () => {
      if (!visible || reducedMotion.matches) video.pause();
      else if (!pausedByUser) void video.play().catch(() => { /* Native controls remain available if autoplay is blocked. */ });
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      syncPlayback();
    });
    observer.observe(video);
    video.addEventListener('pause', rememberPause);
    video.addEventListener('play', rememberPlay);
    reducedMotion.addEventListener('change', syncPlayback);
    return () => {
      observer.disconnect();
      video.removeEventListener('pause', rememberPause);
      video.removeEventListener('play', rememberPlay);
      reducedMotion.removeEventListener('change', syncPlayback);
      video.pause();
    };
  }, []);

  return (
    <video
      ref={videoRef}
      className="brrro-motion"
      aria-label="Анимация BRRRO: прогулка с собакой"
      controls
      loop
      muted
      playsInline
      preload="metadata"
      poster={BRRRO_MOTION.poster}
      src={BRRRO_MOTION.src}
      width={BRRRO_MOTION.width}
      height={BRRRO_MOTION.height}
    >
      Ваш браузер не поддерживает видео. <a href={BRRRO_MOTION.src}>Открыть анимацию BRRRO</a>.
    </video>
  );
};
