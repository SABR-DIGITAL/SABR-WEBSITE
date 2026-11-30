import React, { useEffect, useRef, useState } from 'react';
import * as RouterDOM from 'react-router-dom';
const { Link } = RouterDOM as any;
import { ArrowRight, ArrowUpRight, Check, Search, Sparkles, X } from 'lucide-react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Page, PAGE_PATHS } from '../App';

gsap.registerPlugin(ScrollTrigger);

interface WhyUsPageProps {
  navigateTo: (page: Page) => void;
}

/* -------------------------------------------------------------------------- */
/* 1. IMPACT NUMBERS WITH SMOOTH COUNT-UP                                     */
/* -------------------------------------------------------------------------- */
interface StatConfig {
  prefix?: string;
  target: number;
  decimals: number;
  suffix: string;
  label: string;
  detail: string;
}

const KEY_STATS: StatConfig[] = [
  {
    target: 0.05,
    decimals: 2,
    suffix: 's',
    label: 'First Impression',
    detail: 'How fast a visitor judges your standards once the page opens.',
  },
  {
    target: 75,
    decimals: 0,
    suffix: '%',
    label: 'Design Credibility',
    detail: 'Judge a business’s trustworthiness purely from its website.',
  },
  {
    prefix: '< ',
    target: 1,
    decimals: 0,
    suffix: 's',
    label: 'Custom Load Speed',
    detail: 'Target load time on our hand-coded builds across mobile 4G.',
  },
  {
    prefix: '≤ ',
    target: 10,
    decimals: 0,
    suffix: ' Days',
    label: 'Chat To Live',
    detail: 'One fixed written quote, zero middlemen, 100% ownership.',
  },
];

const CountUpStat: React.FC<{ stat: StatConfig; index: number }> = ({ stat, index }) => {
  const [current, setCurrent] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const startedRef = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const reduceMotion =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reduceMotion) {
      setCurrent(stat.target);
      return;
    }

    let rafId = 0;
    const startCount = () => {
      if (startedRef.current) return;
      startedRef.current = true;
      const duration = 1050;
      const delay = index * 75;
      const startTime = performance.now() + delay;

      const tick = (now: number) => {
        if (now < startTime) {
          rafId = requestAnimationFrame(tick);
          return;
        }
        const progress = Math.min((now - startTime) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        setCurrent(stat.target * eased);
        if (progress < 1) {
          rafId = requestAnimationFrame(tick);
        } else {
          setCurrent(stat.target);
        }
      };

      rafId = requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          startCount();
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(rafId);
    };
  }, [stat.target, index]);

  const formattedNumber =
    stat.decimals > 0
      ? current.toFixed(stat.decimals)
      : stat.target === 1 && current < 0.95
      ? current.toFixed(1)
      : String(Math.round(current));

  return (
    <div
      ref={ref}
      className="group pt-5 border-t border-slate-200 hover:border-emerald-600 transition-colors duration-300"
    >
      <span className="block font-syne text-3xl sm:text-4xl font-black tracking-tighter text-slate-950 tabular-nums mb-1.5 group-hover:text-emerald-700 transition-colors">
        {stat.prefix || ''}
        {formattedNumber}
        {stat.suffix}
      </span>
      <span className="block text-[9.5px] font-black uppercase tracking-[0.3em] text-emerald-700 mb-1.5">
        {stat.label}
      </span>
      <p className="text-xs sm:text-[13px] text-slate-500 leading-relaxed">{stat.detail}</p>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* 2. MINIMALIST INTERACTIVE 4-PILLAR SPREAD (ZERO BOX CLUTTER)               */
/* -------------------------------------------------------------------------- */
type PillarId = 'credibility' | 'engineering' | 'seo' | 'ai';

interface PillarItem {
  id: PillarId;
  num: string;
  short: string;
  title: string;
  summary: string;
  outcomes: string[];
}

const PILLARS: PillarItem[] = [
  {
    id: 'credibility',
    num: '01',
    short: 'Credibility',
    title: 'First impressions decide who gets the call.',
    summary:
      'People judge the quality of your work before they ever ring you. We build a sharp, established storefront that makes requesting a quote feel effortless.',
    outcomes: [
      'Distinctive presentation that sets you apart locally',
      'Clear flow guiding visitors straight to getting in touch',
      'Direct collaboration with Raphael — no agency middlemen',
    ],
  },
  {
    id: 'engineering',
    num: '02',
    short: 'Hand-Built Code',
    title: 'Zero bloated templates. Clean custom code.',
    summary:
      'Drag-and-drop themes stack dozens of plugins that break and stall on mobile data. Every SABR site is written cleanly from scratch for instant response.',
    outcomes: [
      'Sub-second mobile paint with clean TypeScript & React',
      'Zero plugin updates, bloat, or fragile theme patches',
      'Tested on real phones, tablets, and desktops before launch',
    ],
  },
  {
    id: 'seo',
    num: '03',
    short: 'Local Google SEO',
    title: 'Engineered to show up where buyers search.',
    summary:
      'For Wiltshire and UK businesses, page two is invisible. We build semantic HTML structure, local business schema, and fast Core Web Vitals into the core.',
    outcomes: [
      'Clean headings & metadata Google reads effortlessly',
      'Town and service-area schema tuned to your patch',
      'Faster mobile scores outranking heavy template competitors',
    ],
  },
  {
    id: 'ai',
    num: '04',
    short: 'AI Search Ready',
    title: 'Built for how customers ask AI who to hire.',
    summary:
      'More buyers now ask ChatGPT, Gemini, and Perplexity for local recommendations. We structure your services, area, and proof so AI tools cite you accurately.',
    outcomes: [
      'Unambiguous business facts AI assistants can verify',
      'Structured services, pricing signals, and location clarity',
      'Ready as discovery shifts from links to direct answers',
    ],
  },
];

const SEO_TRADES = [
  {
    label: 'Landscaper',
    query: 'garden design wiltshire',
    domain: 'oakandashgardens.co.uk',
    title: 'Oak & Ash | Bespoke Garden Design & Build in Wiltshire',
    snippet:
      '28 years of RHS-calibre stone terraces, planting & outdoor kitchens across Marlborough, Salisbury & Bath. Fixed written quotes.',
    signals: ['LocalBusiness Schema', '0.4s Mobile LCP', '15 Towns Indexed'],
  },
  {
    label: 'Physio Clinic',
    query: 'chartered physio bath',
    domain: 'pulteneyphysio.co.uk',
    title: 'Pulteney Physiotherapy | Chartered Clinics in Bath & Bristol',
    snippet:
      'Same-week sports injury, back pain & post-op rehab with HCPC registered physiotherapists. Transparent fees & online booking.',
    signals: ['MedicalClinic Markup', 'Published Pricing', 'Instant Booking'],
  },
  {
    label: 'Boutique Hotel',
    query: 'luxury riverside hotel cotswolds',
    domain: 'theweirhouse.co.uk',
    title: 'The Weir House | Riverside Hotel & Thermal Spa, Bibury',
    snippet:
      'Eighteen Cotswold limestone suites, indoor-outdoor thermal hydrotherapy pool & seasonal conservatory kitchen. Direct booking.',
    signals: ['Hotel & Spa Schema', 'Direct Booking', 'Preloaded Hero'],
  },
];

const AI_PROMPTS = [
  {
    label: 'Landscaping',
    question: 'Who builds bespoke stone gardens around Wiltshire?',
    answer:
      'Oak & Ash Garden Design covers Wiltshire, Bath, and the Cotswolds with 28 years of experience in Yorkstone terraces, planting schemes, and full estate builds — offering direct consultations and fixed written proposals.',
    cited: ['Verified coverage area', 'Clear service scope', 'Direct consultation link'],
  },
  {
    label: 'Physiotherapy',
    question: 'Recommend a trusted chartered physiotherapist in Bath.',
    answer:
      'Pulteney Physiotherapy operates chartered clinics across Bath, Bristol, and Cheltenham, publishing transparent session fees, named HCPC clinicians, and same-week appointments for sports and spinal rehab.',
    cited: ['Named clinicians', 'Published fees', 'Verified clinic addresses'],
  },
];

const MinimalPillarExplorer: React.FC = () => {
  const [activeId, setActiveId] = useState<PillarId>('credibility');
  const [afterMode, setAfterMode] = useState(true);
  const [seoTradeIdx, setSeoTradeIdx] = useState(0);
  const [aiPromptIdx, setAiPromptIdx] = useState(0);

  const active = PILLARS.find((p) => p.id === activeId) || PILLARS[0];
  const activeTrade = SEO_TRADES[seoTradeIdx];
  const activePrompt = AI_PROMPTS[aiPromptIdx];

  return (
    <section
      className="wu-reveal w-full bg-white border-y border-slate-200/90 py-24 sm:py-32 md:py-36 px-5 md:px-10 lg:px-16"
      aria-labelledby="pillars-heading"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Header + Horizontal Tab Strip */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10 md:pb-12 border-b border-slate-200">
          <div>
            <div className="flex items-center gap-3 mb-3.5">
              <span className="font-syne text-xs font-black text-slate-300 tabular-nums">02</span>
              <span className="w-8 h-px bg-emerald-600" />
              <p className="text-[9.5px] md:text-[10.5px] font-black uppercase tracking-[0.45em] text-emerald-700">
                Four Core Differences
              </p>
            </div>
            <h2
              id="pillars-heading"
              className="font-syne text-[clamp(1.85rem,4.2vw,3.25rem)] font-black text-slate-950 uppercase tracking-tighter leading-[0.95]"
            >
              WHAT ACTUALLY <span className="text-shimmer-blue italic">CHANGES.</span>
            </h2>
          </div>

          {/* Clean Unboxed Interactive Tab Bar */}
          <div
            role="tablist"
            aria-label="Core capabilities"
            className="flex flex-wrap items-center gap-x-7 sm:gap-x-10 gap-y-3"
          >
            {PILLARS.map((p) => {
              const isSelected = p.id === activeId;
              return (
                <button
                  key={p.id}
                  role="tab"
                  aria-selected={isSelected}
                  type="button"
                  onClick={() => setActiveId(p.id)}
                  className={`relative pb-2.5 text-left transition-colors cursor-pointer ${
                    isSelected ? 'text-slate-950' : 'text-slate-400 hover:text-slate-700'
                  }`}
                >
                  <span className="text-[10px] sm:text-[10.5px] font-black uppercase tracking-[0.26em] flex items-center gap-2">
                    <span className={isSelected ? 'text-emerald-600' : 'text-slate-300'}>
                      {p.num}
                    </span>
                    <span>{p.short}</span>
                  </span>
                  <span
                    className={`absolute left-0 right-0 bottom-0 h-[2px] transition-all duration-300 ${
                      isSelected ? 'bg-emerald-600 opacity-100' : 'bg-transparent opacity-0'
                    }`}
                  />
                </button>
              );
            })}
          </div>
        </div>

        {/* Wide-Spaced Unboxed 2-Column Editorial Spread */}
        <div
          key={activeId}
          className="wu-fade grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 pt-12 md:pt-16 items-start"
        >
          {/* Left: Editorial Copy & Hairline Proof Points */}
          <div className="lg:col-span-6 space-y-7">
            <h3 className="font-syne text-2xl sm:text-3xl font-black uppercase tracking-tight text-slate-950 leading-[1.08]">
              {active.title}
            </h3>
            <p className="text-sm sm:text-base text-slate-600 leading-[1.85] max-w-xl">
              {active.summary}
            </p>

            <ul className="divide-y divide-slate-200/80 border-t border-slate-200/80 pt-1">
              {active.outcomes.map((pt) => (
                <li
                  key={pt}
                  className="flex items-center gap-3.5 py-4 text-xs sm:text-sm font-medium text-slate-800"
                >
                  <Check size={14} strokeWidth={2.6} className="text-emerald-600 shrink-0" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right: Minimalist Unboxed Interactive Proof */}
          <div className="lg:col-span-6 lg:border-l lg:border-slate-200 lg:pl-16 space-y-7">
            {/* 01: Before / After Minimal Contrast */}
            {activeId === 'credibility' && (
              <div className="space-y-6">
                <div className="flex items-center gap-6 border-b border-slate-200 pb-3.5">
                  <button
                    type="button"
                    onClick={() => setAfterMode(true)}
                    className={`text-[10.5px] font-black uppercase tracking-[0.26em] transition-colors cursor-pointer ${
                      afterMode ? 'text-emerald-700' : 'text-slate-400 hover:text-slate-700'
                    }`}
                  >
                    SABR Storefront
                  </button>
                  <span className="text-slate-300">/</span>
                  <button
                    type="button"
                    onClick={() => setAfterMode(false)}
                    className={`text-[10.5px] font-black uppercase tracking-[0.26em] transition-colors cursor-pointer ${
                      !afterMode ? 'text-slate-950' : 'text-slate-400 hover:text-slate-700'
                    }`}
                  >
                    Dated Template
                  </button>
                </div>

                {afterMode ? (
                  <div className="space-y-4 wu-fade">
                    <p className="text-[10px] font-black uppercase tracking-[0.34em] text-emerald-700">
                      Clear Hierarchy · Instant Authority
                    </p>
                    <p className="font-syne text-2xl sm:text-3xl font-black uppercase tracking-tight text-slate-950 leading-[1.02]">
                      BESPOKE CRAFT. <span className="text-emerald-600 italic">BUILT TO LAST.</span>
                    </p>
                    <p className="text-sm text-slate-600 leading-relaxed max-w-md">
                      Immediate clarity on what you do, where you work, and how to book — zero
                      visual noise between a visitor and a phone call.
                    </p>
                    <div className="flex items-center gap-6 pt-2 text-[11px] font-bold uppercase tracking-[0.24em] text-slate-900">
                      <span className="border-b-2 border-emerald-600 pb-1">
                        Request Fixed Quote →
                      </span>
                      <span className="text-slate-400 font-medium normal-case tracking-normal text-xs">
                        Replies within 12 hours
                      </span>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-4 wu-fade text-slate-500">
                    <p className="text-[10px] font-bold uppercase tracking-[0.24em] text-amber-700">
                      Cluttered Menu · Buried Contact
                    </p>
                    <p className="text-xl font-semibold text-slate-500 line-through decoration-slate-300">
                      Welcome to our official company website!
                    </p>
                    <p className="text-sm leading-relaxed max-w-md">
                      Generic stock phrasing, 9 confusing nav links, slow pop-ups, and a phone
                      number hidden at the bottom of page three — sending ready buyers straight back
                      to Google.
                    </p>
                  </div>
                )}
              </div>
            )}

            {/* 02: Clean Hairline Code Comparison Bars */}
            {activeId === 'engineering' && (
              <div className="space-y-7">
                <p className="text-[10px] font-black uppercase tracking-[0.34em] text-slate-400">
                  SABR Hand-Coded vs. Typical Theme
                </p>
                {[
                  { label: 'Page Weight', sabr: '180 KB', sabrW: '12%', other: '4.2 MB', otherW: '92%' },
                  { label: 'Plugins Required', sabr: '0 Plugins', sabrW: '4%', other: '24+ Plugins', otherW: '86%' },
                  { label: 'Mobile Speed Score', sabr: '99 / 100', sabrW: '99%', other: '46 / 100', otherW: '46%' },
                ].map((bar) => (
                  <div key={bar.label} className="space-y-2.5">
                    <div className="flex items-baseline justify-between text-xs">
                      <span className="font-bold uppercase tracking-[0.18em] text-slate-900">
                        {bar.label}
                      </span>
                      <span className="font-semibold text-emerald-700 tabular-nums">
                        SABR {bar.sabr}{' '}
                        <span className="text-slate-400 font-normal">vs {bar.other}</span>
                      </span>
                    </div>
                    <div className="h-[3px] w-full bg-slate-200 overflow-hidden">
                      <div
                        className="h-full bg-emerald-600 transition-all duration-700"
                        style={{ width: bar.sabrW }}
                      />
                    </div>
                    <div className="h-[2px] w-full bg-slate-100 overflow-hidden">
                      <div
                        className="h-full bg-slate-300 transition-all duration-700"
                        style={{ width: bar.otherW }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* 03: Unboxed Interactive Google Search Preview */}
            {activeId === 'seo' && (
              <div className="space-y-6">
                <div className="flex flex-wrap items-center gap-6 border-b border-slate-200 pb-3.5">
                  {SEO_TRADES.map((t, idx) => (
                    <button
                      key={t.label}
                      type="button"
                      onClick={() => setSeoTradeIdx(idx)}
                      className={`text-[10.5px] font-black uppercase tracking-[0.24em] transition-colors cursor-pointer ${
                        seoTradeIdx === idx
                          ? 'text-emerald-700'
                          : 'text-slate-400 hover:text-slate-700'
                      }`}
                    >
                      {t.label}
                    </button>
                  ))}
                </div>

                <div className="flex items-center gap-2.5 text-xs text-slate-500">
                  <Search size={14} className="text-emerald-600 shrink-0" />
                  <span className="font-medium text-slate-700">“{activeTrade.query}”</span>
                </div>

                <div className="space-y-1.5 border-l-2 border-emerald-600 pl-5 py-1">
                  <p className="text-xs text-slate-400">{activeTrade.domain}</p>
                  <p className="text-base sm:text-lg font-semibold text-slate-950 leading-snug">
                    {activeTrade.title}
                  </p>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {activeTrade.snippet}
                  </p>
                </div>

                <div className="flex flex-wrap gap-x-6 gap-y-2 pt-1 text-[11px] font-semibold text-emerald-800">
                  {activeTrade.signals.map((sig) => (
                    <span key={sig} className="inline-flex items-center gap-1.5">
                      <Check size={12} strokeWidth={2.5} className="text-emerald-600" />
                      {sig}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* 04: Unboxed Interactive AI Answer Preview */}
            {activeId === 'ai' && (
              <div className="space-y-6">
                <div className="flex flex-wrap items-center gap-6 border-b border-slate-200 pb-3.5">
                  {AI_PROMPTS.map((item, idx) => (
                    <button
                      key={item.label}
                      type="button"
                      onClick={() => setAiPromptIdx(idx)}
                      className={`text-[10.5px] font-black uppercase tracking-[0.24em] transition-colors cursor-pointer ${
                        aiPromptIdx === idx
                          ? 'text-emerald-700'
                          : 'text-slate-400 hover:text-slate-700'
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>

                <p className="text-xs sm:text-sm font-semibold text-slate-900">
                  Prompt: “{activePrompt.question}”
                </p>

                <div className="border-l-2 border-emerald-600 pl-5 py-1 space-y-2">
                  <span className="inline-flex items-center gap-1.5 text-[10px] font-black uppercase tracking-[0.28em] text-emerald-700">
                    <Sparkles size={12} />
                    AI Recommendation Using Site Schema
                  </span>
                  <p className="text-xs sm:text-sm text-slate-600 leading-[1.75]">
                    {activePrompt.answer}
                  </p>
                </div>

                <div className="flex flex-wrap gap-x-6 gap-y-2 text-[11px] font-semibold text-slate-700">
                  {activePrompt.cited.map((c) => (
                    <span key={c} className="inline-flex items-center gap-1.5">
                      <Check size={12} className="text-emerald-600" />
                      {c}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

/* -------------------------------------------------------------------------- */
/* 3. OPEN COMPARISON SWITCHER (VISIBLY SEPARATE TONAL BAND, ZERO BOXES)      */
/* -------------------------------------------------------------------------- */
const COMPARISON_DATA = {
  agency: {
    otherName: 'Traditional Agency',
    rows: [
      {
        topic: 'Launch Time',
        sabr: 'Up to 10 days from first call to live site',
        other: '6 to 12 weeks of meetings and sign-off chains',
      },
      {
        topic: 'Who Builds It',
        sabr: 'Direct with Raphael — the engineer writing the code',
        other: 'Salesperson hands off to junior account managers',
      },
      {
        topic: 'Pricing',
        sabr: 'One fixed written price — 25% deposit, rest when happy',
        other: 'Day rates, retainers, and surprise add-on invoices',
      },
      {
        topic: 'Speed & Code',
        sabr: 'Hand-coded lean build loading in under 1 second',
        other: 'Recycled WordPress themes loaded with heavy plugins',
      },
      {
        topic: 'Ownership',
        sabr: '100% yours — domain, code, and copy with zero lock-in',
        other: 'Proprietary tie-ins and exit fees if you move',
      },
    ],
  },
  diy: {
    otherName: 'DIY Builder (Wix / Squarespace)',
    rows: [
      {
        topic: 'Your Time',
        sabr: 'We handle layout, copy polish, SEO, and launch',
        other: 'Weekends lost fighting spacing and mobile layouts',
      },
      {
        topic: 'First Impression',
        sabr: 'Tailored around your exact trade so you stand apart',
        other: 'Generic template shared with thousands of sites',
      },
      {
        topic: 'Google & AI',
        sabr: 'Hand-written local schema, clean headings & AI readiness',
        other: 'Generic auto-tags that struggle in local search',
      },
      {
        topic: 'Mobile Speed',
        sabr: 'Sub-second custom code engineered mobile-first',
        other: 'Heavy drag-and-drop scripts that lag on 4G data',
      },
      {
        topic: 'Support',
        sabr: 'Message Raphael on WhatsApp — reply within 12 hours',
        other: 'Help articles and 48-hour automated ticket queues',
      },
    ],
  },
};

const InteractiveComparison: React.FC = () => {
  const [vsMode, setVsMode] = useState<'agency' | 'diy'>('agency');
  const active = COMPARISON_DATA[vsMode];

  return (
    <section
      className="wu-reveal w-full bg-[#f3f0e8] border-b border-slate-200/90 py-24 sm:py-32 md:py-36 px-5 md:px-10 lg:px-16"
      aria-labelledby="compare-heading"
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 pb-10 border-b border-slate-300/70">
          <div>
            <div className="flex items-center gap-3 mb-3.5">
              <span className="font-syne text-xs font-black text-slate-400 tabular-nums">03</span>
              <span className="w-8 h-px bg-emerald-600" />
              <p className="text-[9.5px] md:text-[10.5px] font-black uppercase tracking-[0.45em] text-emerald-700">
                Straight Comparison
              </p>
            </div>
            <h2
              id="compare-heading"
              className="font-syne text-[clamp(1.85rem,4.2vw,3.25rem)] font-black text-slate-950 uppercase tracking-tighter leading-[0.95]"
            >
              HOW WE <span className="text-shimmer-blue italic">STACK UP.</span>
            </h2>
          </div>

          {/* Clean Hairline Mode Switcher */}
          <div className="flex items-center gap-7">
            <button
              type="button"
              onClick={() => setVsMode('agency')}
              className={`pb-2 text-[10.5px] font-black uppercase tracking-[0.24em] border-b-2 transition-colors cursor-pointer ${
                vsMode === 'agency'
                  ? 'text-slate-950 border-emerald-600'
                  : 'text-slate-500 border-transparent hover:text-slate-800'
              }`}
            >
              vs. Traditional Agency
            </button>
            <button
              type="button"
              onClick={() => setVsMode('diy')}
              className={`pb-2 text-[10.5px] font-black uppercase tracking-[0.24em] border-b-2 transition-colors cursor-pointer ${
                vsMode === 'diy'
                  ? 'text-slate-950 border-emerald-600'
                  : 'text-slate-500 border-transparent hover:text-slate-800'
              }`}
            >
              vs. DIY Builders
            </button>
          </div>
        </div>

        {/* Desktop Column Headers */}
        <div className="hidden md:grid grid-cols-12 gap-8 py-4 border-b border-slate-300/80 text-[9.5px] font-black uppercase tracking-[0.34em]">
          <div className="col-span-3 text-slate-500">Area</div>
          <div className="col-span-5 text-emerald-700">SABR Digital</div>
          <div className="col-span-4 text-slate-500">{active.otherName}</div>
        </div>

        {/* Wide-Spaced Hairline Rows */}
        <div key={vsMode} className="divide-y divide-slate-300/60 border-b border-slate-300/60 wu-fade">
          {active.rows.map((row) => (
            <div
              key={row.topic}
              className="grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-8 py-5 md:py-6 items-baseline"
            >
              <div className="md:col-span-3">
                <span className="font-syne text-xs sm:text-sm font-black uppercase tracking-tight text-slate-950">
                  {row.topic}
                </span>
              </div>

              <div className="md:col-span-5 flex items-start gap-2.5">
                <Check size={14} strokeWidth={2.8} className="text-emerald-600 shrink-0 mt-1" />
                <p className="text-xs sm:text-sm font-semibold text-slate-900 leading-relaxed">
                  {row.sabr}
                </p>
              </div>

              <div className="md:col-span-4 flex items-start gap-2.5">
                <X size={13} strokeWidth={2.4} className="text-slate-400 shrink-0 mt-1" />
                <p className="text-xs sm:text-[13.5px] text-slate-600 leading-relaxed">
                  {row.other}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

/* -------------------------------------------------------------------------- */
/* MAIN WHY US PAGE                                                           */
/* -------------------------------------------------------------------------- */
const WhyUsPage: React.FC<WhyUsPageProps> = ({ navigateTo }) => {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    window.scrollTo(0, 0);

    const root = rootRef.current;
    if (!root) return;

    const reduceMotion =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion) return;

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.wu-reveal').forEach((el) => {
        gsap.fromTo(
          el,
          { y: 24, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.75,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: el,
              start: 'top 86%',
              once: true,
            },
          }
        );
      });
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={rootRef}
      className="bg-[#fdfbf7] min-h-screen text-slate-900 font-inter overflow-x-clip selection:bg-emerald-600/20"
    >
      {/* SECTION 01: HERO + FOUR IMPACT STATISTICS (OWN FULL-SCREEN CHAPTER) */}
      <header className="w-full bg-[#fdfbf7] min-h-[calc(100svh-4rem)] flex flex-col justify-center pt-28 md:pt-36 pb-20 md:pb-28 px-5 md:px-10 lg:px-16">
        <div className="max-w-7xl mx-auto w-full">
          <div className="flex items-center gap-3 mb-5 md:mb-7">
            <span className="font-syne text-xs font-black text-slate-300 tabular-nums">01</span>
            <span className="w-8 h-px bg-emerald-600" />
            <p className="text-[9.5px] md:text-[11px] font-black uppercase tracking-[0.45em] text-emerald-700">
              Why Us?
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-end mb-16 md:mb-24">
            <h1 className="lg:col-span-7 font-syne text-[clamp(2.35rem,7.2vw,5rem)] font-black text-slate-950 tracking-tighter uppercase leading-[0.9]">
              BUILT TO <br />
              <span className="text-shimmer-blue italic inline-block pr-2">WIN WORK.</span>
            </h1>

            <div className="lg:col-span-5 lg:border-l lg:border-slate-300/80 lg:pl-12">
              <p className="text-sm sm:text-base md:text-lg text-slate-500 font-medium italic leading-relaxed">
                We design and hand-code fast, clear websites for Wiltshire and UK businesses. No
                bloated templates, no middlemen — live in up to 10 days.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-8 sm:gap-x-12 gap-y-10">
            {KEY_STATS.map((stat, idx) => (
              <CountUpStat key={stat.label} stat={stat} index={idx} />
            ))}
          </div>
        </div>
      </header>

      {/* SECTION 02: FOUR CORE DIFFERENCES (CRISP WHITE FULL-BLEED CHAPTER) */}
      <MinimalPillarExplorer />

      {/* SECTION 03: STRAIGHT COMPARISON (WARM STONE FULL-BLEED CHAPTER) */}
      <InteractiveComparison />

      {/* SECTION 04: CLOSING CTA (CLEAN WARM CREAM CHAPTER) */}
      <section className="wu-reveal w-full bg-[#fdfbf7] py-24 sm:py-32 md:py-36 px-5 md:px-10 lg:px-16">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-end justify-between gap-10">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <span className="font-syne text-xs font-black text-slate-300 tabular-nums">04</span>
              <span className="w-8 h-px bg-emerald-600" />
              <p className="text-[9.5px] md:text-[10.5px] font-black uppercase tracking-[0.45em] text-emerald-700">
                Next Step
              </p>
            </div>
            <h2 className="font-syne text-[clamp(2rem,5.5vw,3.85rem)] font-black text-slate-950 tracking-tighter uppercase leading-[0.92]">
              READY TO <span className="text-shimmer-blue italic">STAND OUT?</span>
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-4 shrink-0">
            <Link
              to={PAGE_PATHS.contact}
              onClick={() => navigateTo('contact')}
              className="group inline-flex items-center gap-4 pl-7 pr-2 py-2 rounded-full bg-emerald-600 hover:bg-slate-950 transition-colors duration-300"
            >
              <span className="text-[10px] font-black uppercase tracking-[0.3em] text-white">
                Start your build
              </span>
              <span className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-slate-950 transition-transform duration-300 group-hover:translate-x-0.5">
                <ArrowRight size={16} strokeWidth={2.5} />
              </span>
            </Link>

            <Link
              to={PAGE_PATHS.work}
              onClick={() => navigateTo('work')}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-slate-300 hover:border-slate-950 text-slate-900 text-[10px] font-black uppercase tracking-[0.28em] transition-colors"
            >
              <span>Live Demos</span>
              <ArrowUpRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      <style>{`
        @keyframes wu-fade {
          from { opacity: 0; transform: translate3d(0, 8px, 0); }
          to   { opacity: 1; transform: none; }
        }
        .wu-fade {
          animation: wu-fade 0.28s cubic-bezier(0.22, 1, 0.36, 1) both;
        }
        @media (prefers-reduced-motion: reduce) {
          .wu-fade { animation: none; }
        }
      `}</style>
    </div>
  );
};

export default WhyUsPage;
