import React from 'react';
import * as RouterDOM from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { Page, PAGE_PATHS } from '../App';
import { warmDemoChunk, type DemoId } from './demos/demoChunks';

const { Link } = RouterDOM as any;

interface OurWorkCarouselProps {
  navigateTo?: (page: Page) => void;
}

interface WorkCarouselItem {
  key: string;
  demoId: DemoId;
  label: string;
  alt: string;
  path: string;
  src: string;
  objectPos?: string;
}

/**
 * Every carousel card uses a lightweight local WebP asset served straight from
 * /public/images/ and preloaded in index.html so every card paints immediately
 * with zero blank tiles or external network latency.
 */
const CAROUSEL_ITEMS: WorkCarouselItem[] = [
  {
    key: 'equestrian-luxury',
    demoId: 'equestrian-luxury',
    label: 'Equestrian V1',
    alt: 'Bramble & Bay Luxury Equestrian hero frame',
    path: '/demo/equestrian-luxury',
    src: '/images/projects/equestrian-luxury-frame.webp',
  },
  {
    key: 'landscaping-luxury',
    demoId: 'landscaping-luxury',
    label: 'Landscaping',
    alt: 'Oak & Ash Luxury Landscaping hero photograph',
    path: '/demo/landscaping-luxury',
    src: '/images/projects/landscaping-preview.webp',
  },
  {
    key: 'hotel-weir',
    demoId: 'hotel-weir',
    label: 'The Weir House',
    alt: 'The Weir House riverside luxury hotel and spa suite',
    path: '/demo/hotel-weir',
    src: '/images/hotel-demos/weir-suite-hero.webp',
  },
  {
    key: 'physio',
    demoId: 'physio',
    label: 'Physiotherapy',
    alt: 'Pulteney Physiotherapy clinic rehabilitation session',
    path: '/demo/physio',
    src: '/images/projects/physio-preview.webp',
  },
  {
    key: 'equestrian-vibrant',
    demoId: 'equestrian-vibrant',
    label: 'Equestrian V2',
    alt: 'Bramble & Bay Vibrant Showjumping hero photograph',
    path: '/demo/equestrian-vibrant',
    src: '/images/projects/equestrian-vibrant-hero.webp',
    objectPos: 'object-[center_45%]',
  },
  {
    key: 'cafe',
    demoId: 'cafe',
    label: 'Cafe',
    alt: 'The Hearth Cafe steaming artisan coffees',
    path: '/demo/cafe',
    src: '/images/projects/cafe-hero.webp',
  },
];

// Preload and decode all carousel frames at module evaluation time so they are
// resident in browser memory before the carousel ever enters the viewport.
if (typeof window !== 'undefined') {
  CAROUSEL_ITEMS.forEach((item) => {
    const img = new Image();
    img.decoding = 'sync';
    (img as any).fetchPriority = 'high';
    img.src = item.src;
    img.decode?.().catch(() => {});
  });
}

const CarouselCard: React.FC<{ item: WorkCarouselItem }> = ({ item }) => (
  <Link
    to={item.path}
    aria-label={`${item.label} — ${item.alt}`}
    onMouseEnter={() => warmDemoChunk(item.demoId)}
    onTouchStart={() => warmDemoChunk(item.demoId)}
    onClick={() => {
      if (item.key === 'landscaping-luxury' && typeof window !== 'undefined') {
        (window as any).__oakAshLuxuryInternalNav = false;
      }
    }}
    className="group/card w-[270px] sm:w-[360px] md:w-[410px] shrink-0 flex flex-col items-start focus:outline-none"
  >
    <div className="relative w-full aspect-[16/10] overflow-hidden bg-[#ECE8DF] border border-stone-200/80">
      <img
        src={item.src}
        alt={item.alt}
        width={1280}
        height={800}
        loading="eager"
        decoding="sync"
        fetchPriority="high"
        className={`w-full h-full object-cover ${
          item.objectPos || 'object-center'
        } transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/card:scale-[1.03]`}
      />
    </div>

    <div className="pt-3 w-full flex items-center gap-3">
      <span className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-emerald-600 group-hover/card:bg-slate-950 text-white text-[9.5px] sm:text-[10px] font-bold uppercase tracking-[0.22em] transition-colors duration-200 shrink-0">
        <span>Open Demo</span>
        <ArrowUpRight
          size={12}
          className="transition-transform duration-300 group-hover/card:translate-x-0.5 group-hover/card:-translate-y-0.5"
        />
      </span>
      <span className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-500 truncate">
        {item.label}
      </span>
    </div>
  </Link>
);

const OurWorkCarousel: React.FC<OurWorkCarouselProps> = ({ navigateTo }) => {
  return (
    <section
      aria-label="Our Work Demo Carousel"
      className="relative py-12 sm:py-16 md:py-20 bg-[#fdfbf7] border-t border-stone-200/60 overflow-hidden"
    >
      {/* Header Row */}
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-16 mb-7 sm:mb-10 flex items-center justify-between gap-4">
        <h2 className="font-syne text-2xl sm:text-4xl md:text-5xl font-black text-slate-950 uppercase tracking-tighter leading-none">
          OUR <span className="text-shimmer-blue italic pr-2">WORK</span>
        </h2>

        <Link
          to={PAGE_PATHS.work}
          onClick={() => navigateTo?.('work')}
          className="group inline-flex items-center gap-2.5 px-4 sm:px-5 py-2.5 bg-emerald-600 hover:bg-slate-950 text-white text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.24em] transition-colors duration-200 shrink-0"
        >
          <span>VIEW ALL DEMOS</span>
          <ArrowUpRight
            size={14}
            className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          />
        </Link>
      </div>

      {/* Mathematically Exact Two-Track Circular Loop (Zero Reset Glitch) */}
      <div className="relative w-full overflow-hidden">
        <div className="sabr-work-marquee flex w-max">
          {/* Track A */}
          <div className="flex items-start gap-4 sm:gap-6 pr-4 sm:pr-6 shrink-0">
            {CAROUSEL_ITEMS.map((item) => (
              <CarouselCard key={`a-${item.key}`} item={item} />
            ))}
          </div>
          {/* Track B — Exact Mirror for Seamless Infinite Wrap */}
          <div
            aria-hidden="true"
            className="flex items-start gap-4 sm:gap-6 pr-4 sm:pr-6 shrink-0"
          >
            {CAROUSEL_ITEMS.map((item) => (
              <CarouselCard key={`b-${item.key}`} item={item} />
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @keyframes sabrWorkMarquee {
          0% { transform: translate3d(0, 0, 0); }
          100% { transform: translate3d(-50%, 0, 0); }
        }
        .sabr-work-marquee {
          animation: sabrWorkMarquee 28s linear infinite;
          will-change: transform;
          backface-visibility: hidden;
        }
        @media (max-width: 640px) {
          .sabr-work-marquee {
            animation-duration: 18s;
          }
        }
        .sabr-work-marquee:hover {
          animation-play-state: paused;
        }
      `}</style>
    </section>
  );
};

export default OurWorkCarousel;
