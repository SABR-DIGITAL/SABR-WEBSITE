import React, { useRef } from 'react';
import { Page, PAGE_PATHS } from '../App';
import * as RouterDOM from 'react-router-dom';
const { Link } = RouterDOM as any;
import { ArrowRight } from 'lucide-react';
import { HERO } from '../gateway/GatewayPage';

interface HeroProps {
  navigateTo: (page: Page) => void;
  startAnimation?: boolean;
}

const Hero: React.FC<HeroProps> = ({ navigateTo }) => {
  const containerRef = useRef<HTMLDivElement>(null);

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen h-[100vh] min-h-[100lvh] md:h-screen flex items-center px-6 lg:px-24 overflow-hidden bg-[#0b0d10]"
    >
      {/* Background Image — Immediate Sync Decode + High Fetch Priority */}
      <div className="absolute inset-0 z-0">
        <picture>
          <source type="image/webp" srcSet={HERO['web-design'].srcSet} sizes="100vw" />
          <img
            src="/images/hero-bg-1920.webp"
            srcSet="/images/hero-bg-1280.webp 1280w, /images/hero-bg-1920.webp 1920w, /images/hero-bg-2560.webp 2560w, /images/hero-bg-3840.webp 3840w"
            sizes="100vw"
            width={1920}
            height={1080}
            alt="Misty Wiltshire countryside at sunrise - SABR Digital Web Design Studio"
            className="w-full h-full object-cover"
            loading="eager"
            decoding="sync"
            fetchPriority="high"
          />
        </picture>
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/45 to-black/75" />
      </div>

      {/* Zero-Delay Instant-Paint Hero Typography & Actions */}
      <div className="relative z-10 w-full max-w-4xl mx-auto sm:mx-0 flex flex-col items-center sm:items-start text-center sm:text-left justify-center gap-6 md:gap-8 pt-8">
        <div className="py-1">
          <h1 className="font-syne text-[clamp(2.5rem,7vw,4.4rem)] font-black leading-[0.98] tracking-[-0.035em] text-white">
            <span className="inline-block [text-shadow:0_3px_14px_rgba(0,0,0,0.55)]">
              Rooted in <span className="text-shimmer-blue italic font-black">Wiltshire.</span>
            </span>
          </h1>
        </div>

        <div className="max-w-2xl py-0.5">
          <p className="font-inter text-lg sm:text-xl md:text-2xl text-stone-100 font-normal leading-relaxed tracking-normal [text-shadow:0_2px_8px_rgba(0,0,0,0.6)]">
            Custom designs for Ambitous brands.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 items-center sm:items-start pt-2">
          <Link
            to={PAGE_PATHS.contact}
            onClick={() => navigateTo('contact')}
            className="w-auto px-7 py-3.5 bg-[#f5f2eb] hover:bg-white text-stone-900 rounded-xl font-semibold text-xs sm:text-sm tracking-wide transition-colors duration-150 ease-out shadow-lg inline-flex items-center justify-center gap-2.5 cursor-pointer active:scale-95 whitespace-nowrap"
          >
            <span>Start Your Project</span>
            <ArrowRight size={15} />
          </Link>

          <Link
            to={PAGE_PATHS.work}
            onClick={() => navigateTo('work')}
            className="w-auto px-7 py-3.5 bg-white/10 hover:bg-white/20 text-white/95 border border-white/25 hover:border-white/40 rounded-xl font-medium text-xs sm:text-sm tracking-wide transition-colors duration-150 ease-out md:backdrop-blur-sm inline-flex items-center justify-center gap-2 cursor-pointer active:scale-95 whitespace-nowrap"
          >
            <span>The Work</span>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Hero;
