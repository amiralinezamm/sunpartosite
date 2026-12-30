import React, { useEffect, useRef, useState } from 'react';
import { Calculator } from 'lucide-react';
import { TRUST_METRICS } from '../data/solarData';
import siteContent from '../../content/site';
import heroPoster from '../assets/video/hero-mascot-poster.webp';
import heroPosterMobile from '../assets/video/hero-mascot-poster-mobile.webp';
import heroVideo from '../assets/video/hero-mascot.mp4';
import heroVideoMobile from '../assets/video/hero-mascot-mobile.mp4';
import { scrollToSection } from '../utils/scroll';

const MOBILE_QUERY = '(max-width: 767px)';

// The still image is the first frame of the clip. It is what loads first; the clip is only requested
// after the page has finished loading, fades in over the still, plays once and rests on its last frame.
const HeroMedia: React.FC = () => {
  const [videoSrc, setVideoSrc] = useState<string | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
    const isSlow = connection?.saveData || /2g/.test(connection?.effectiveType ?? '');
    if (isSlow || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const start = () => setVideoSrc(window.matchMedia(MOBILE_QUERY).matches ? heroVideoMobile : heroVideo);
    if (document.readyState === 'complete') {
      start();
      return;
    }
    window.addEventListener('load', start, { once: true });
    return () => window.removeEventListener('load', start);
  }, []);

  useEffect(() => {
    // Autoplay can be refused (e.g. iOS low power mode); the still image simply stays
    if (videoSrc) videoRef.current?.play().catch(() => {});
  }, [videoSrc]);

  // Desktop: 125% wide and pulled left, so the mascot stands left of the text
  const frame = 'absolute inset-y-0 h-full object-cover left-0 w-full object-center md:-left-1/4 md:w-[125%] md:max-w-none';

  return (
    <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
      <picture>
        <source media={MOBILE_QUERY} srcSet={heroPosterMobile} width={480} height={720} />
        <img src={heroPoster} alt="" width={1600} height={900} fetchPriority="high" className={frame} />
      </picture>
      {videoSrc && (
        <video
          ref={videoRef}
          src={videoSrc}
          muted
          playsInline
          preload="auto"
          onPlaying={() => setIsPlaying(true)}
          className={`${frame} transition-opacity duration-700 ${isPlaying ? 'opacity-100' : 'opacity-0'}`}
        />
      )}
      {/* Shade only where text sits: under the header, and below (phone) or beside (desktop) the mascot */}
      <div className="absolute inset-x-0 top-0 h-48 bg-gradient-to-b from-[#0C1730] to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0C1730] from-20% via-[#0C1730]/75 via-40% to-transparent to-65% md:hidden" />
      <div className="absolute inset-0 hidden md:block bg-gradient-to-l from-[#0C1730] from-15% via-[#0C1730]/80 via-40% to-transparent to-65%" />
      <div className="absolute inset-x-0 bottom-0 h-56 hidden md:block bg-gradient-to-t from-[#0C1730] to-transparent" />
    </div>
  );
};

const TrustStrip: React.FC = () => (
  <dl className="grid grid-cols-2 md:grid-cols-4 gap-y-6">
    {TRUST_METRICS.map((metric) => (
      <div key={metric.title} className="flex flex-col md:px-6 md:first:pr-0 md:border-r md:first:border-r-0 border-white/15">
        <dt className="order-2 text-sm text-slate-200">{metric.title}</dt>
        <dd className="order-1 text-2xl md:text-3xl font-black text-[#F2B134]">
          {metric.display ?? (metric.value === null ? 'دارد' : `${Number(metric.value).toLocaleString('fa-IR')}${metric.suffix}`)}
        </dd>
      </div>
    ))}
  </dl>
);

export const Hero: React.FC = () => (
  <section id="hero" aria-label={`معرفی ${siteContent.company.nameFa}`} className="relative bg-[#0C1730] text-white">
    <div className="relative flex flex-col justify-end md:justify-center min-h-[calc(100svh-4rem)] lg:min-h-[92svh] max-h-[60rem] md:pb-28">
      <HeroMedia />

      <div className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-8 md:pb-0">
        <div className="md:w-[45%]">
          <h1>
            <span className="block text-base sm:text-lg font-bold text-[#F2B134]">طراحی و اجرای برق خورشیدی</span>
            <span className="block mt-3 text-[2.5rem] leading-[1.25] lg:text-6xl lg:leading-[1.25] font-black">
              برق مستقل،
              <br />
              از آفتاب خودتان
            </span>
          </h1>
          <button
            type="button"
            id="hero-calculator-shortcut"
            onClick={() => scrollToSection('#calculator')}
            className="mt-7 w-full sm:w-auto inline-flex items-center justify-center gap-3 min-h-14 px-4 sm:px-8 rounded-2xl bg-[#F2B134] hover:bg-[#FFD166] text-[#0C1730] text-base min-[380px]:text-lg font-black transition-colors cursor-pointer focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-white"
          >
            <Calculator className="w-5 h-5" aria-hidden="true" />
            سیستم من چند کیلووات است؟
          </button>
        </div>
      </div>
    </div>

    {/* Glass strip over the bottom of the image on desktop, plain band under it on phones */}
    <div className="relative md:absolute md:inset-x-0 md:bottom-0 border-t border-white/10 md:bg-white/5 md:backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <TrustStrip />
      </div>
    </div>
  </section>
);
