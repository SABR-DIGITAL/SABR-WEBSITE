// The five demo websites are separate route chunks: a visitor to the studio
// site only downloads a demo once they are about to look at it. Everything
// that wants to warm a demo ahead of a click (the projects gallery, the
// entry script for a direct /demo/... link) goes through this one map so the
// chunk is only ever requested once.
export type DemoId =
  | 'landscaping'
  | 'landscaping-traditional'
  | 'landscaping-luxury'
  | 'equestrian'
  | 'equestrian-vibrant'
  | 'equestrian-luxury'
  | 'physio'
  | 'hotel-weir'
  | 'hotel-cloister'
  | 'spa'
  | 'cafe';

const VIBRANT_HERO_IMAGE_URL =
  '/images/projects/equestrian-vibrant-hero.webp';

export const demoChunks: Record<DemoId, () => Promise<unknown>> = {
  landscaping: () => import('./landscaping/Home'),
  'landscaping-traditional': () => import('./landscaping-traditional/TraditionalHome'),
  'landscaping-luxury': () => import('./landscaping-luxury/LuxuryHome'),
  equestrian: () => import('./equestrian/EquestrianHome'),
  'equestrian-vibrant': () => import('./equestrian-vibrant/EquestrianVibrantSite'),
  'equestrian-luxury': () => import('./equestrian-luxury/EquestrianLuxuryHome'),
  physio: () => import('./physio/PhysioHome'),
  'hotel-weir': () => import('./hotel-weir/WeirHotelSite'),
  'hotel-cloister': () => import('./hotel-cloister/CloisterHotelSite'),
  spa: () => import('./spa/SpaHome'),
  cafe: () => import('./cafe/CafeHome')
};

const warmed = new Set<DemoId>();
const warmedMedia = new Set<string>();
const keptVideoElements: HTMLVideoElement[] = [];
const readyVideoBlobs = new Map<string, string>();

export const getReadyVideoSrc = (src: string): string => readyVideoBlobs.get(src) || src;

const warmVideoAsset = (src: string, poster?: string) => {
  if (typeof window === 'undefined' || typeof document === 'undefined') return;
  if (poster && !warmedMedia.has(poster)) {
    warmedMedia.add(poster);
    const img = new Image();
    img.decoding = 'async';
    (img as any).fetchPriority = 'high';
    img.src = poster;
    img.decode?.().catch(() => {});
  }
  if (warmedMedia.has(src)) return;
  warmedMedia.add(src);

  const link = document.createElement('link');
  link.rel = 'preload';
  link.as = 'video';
  link.type = 'video/mp4';
  link.href = src;
  link.setAttribute('fetchpriority', 'high');
  document.head.appendChild(link);

  const vid = document.createElement('video');
  vid.preload = 'auto';
  vid.muted = true;
  vid.defaultMuted = true;
  vid.playsInline = true;
  vid.src = src;
  try {
    vid.load();
  } catch {
    // Ignore load errors in non-media environments
  }
  keptVideoElements.push(vid);

  // Also cache the video binary into a local Blob URL so clicking a demo plays immediately from RAM
  if (typeof fetch === 'function' && typeof URL !== 'undefined' && typeof URL.createObjectURL === 'function') {
    fetch(src, { cache: 'force-cache', priority: 'high' } as RequestInit)
      .then((res) => (res.ok ? res.blob() : null))
      .then((blob) => {
        if (blob && blob.size > 0 && !readyVideoBlobs.has(src)) {
          readyVideoBlobs.set(src, URL.createObjectURL(blob));
        }
      })
      .catch(() => {});
  }
};

const warmImageAsset = (src: string) => {
  if (typeof window === 'undefined' || warmedMedia.has(src)) return;
  warmedMedia.add(src);
  const img = new Image();
  img.decoding = 'async';
  (img as any).fetchPriority = 'high';
  img.src = src;
  if (typeof img.decode === 'function') {
    img.decode().catch(() => {});
  }
};

export const warmDemoChunk = (id: DemoId) => {
  if (id === 'landscaping') {
    warmVideoAsset(
      '/images/projects/landscaping-minimal-hero-4k.mp4',
      '/images/projects/landscaping-minimal-video-poster.webp'
    );
  } else if (id === 'landscaping-luxury') {
    warmImageAsset('/images/projects/landscaping-preview.webp');
  } else if (id === 'equestrian-luxury') {
    warmImageAsset('/images/projects/equestrian-luxury-frame.webp');
    warmVideoAsset('/assets/aistudio/gemini_generated_video_7de186c5_667a4438.mp4');
  } else if (id === 'equestrian-vibrant') {
    warmImageAsset(VIBRANT_HERO_IMAGE_URL);
  } else if (id === 'hotel-weir') {
    warmImageAsset('/images/hotel-demos/weir-suite-hero.webp');
  } else if (id === 'hotel-cloister') {
    warmImageAsset('/images/hotel-demos/cloister-courtyard-hero.webp');
  } else if (id === 'physio') {
    warmImageAsset('/images/projects/physio-preview.webp');
  } else if (id === 'spa') {
    warmImageAsset('/images/projects/spa-preview.webp');
  } else if (id === 'cafe') {
    warmImageAsset('/images/projects/cafe-hero.webp');
  }

  if (warmed.has(id)) return;
  warmed.add(id);
  demoChunks[id]().catch(() => warmed.delete(id));
};

// Proactively start decoding all key demo & carousel WebP photos immediately
// so clicking into any demo or scrolling to the showcase has zero image pop-in.
if (typeof window !== 'undefined') {
  const prewarmKeyDemos = () => {
    [
      '/images/projects/equestrian-luxury-frame.webp',
      '/images/projects/landscaping-preview.webp',
      '/images/hotel-demos/weir-suite-hero.webp',
      '/images/hotel-demos/cloister-courtyard-hero.webp',
      '/images/projects/physio-preview.webp',
      '/images/projects/spa-preview.webp',
      '/images/projects/cafe-hero.webp',
      VIBRANT_HERO_IMAGE_URL,
      '/images/projects/landscaping-minimal-video-poster.webp',
    ].forEach(warmImageAsset);

    warmVideoAsset(
      '/images/projects/landscaping-minimal-hero-4k.mp4',
      '/images/projects/landscaping-minimal-video-poster.webp'
    );
  };
  if (document.readyState === 'complete') {
    prewarmKeyDemos();
  } else {
    window.addEventListener('DOMContentLoaded', prewarmKeyDemos, { once: true });
  }
}

// "/web-design/demo/spa/suites" -> "spa"
export const demoIdFromPath = (pathname: string): DemoId | null => {
  const match = /\/demo\/([a-z-]+)/.exec(pathname);
  const id = match?.[1] as DemoId | undefined;
  return id && id in demoChunks ? id : null;
};
