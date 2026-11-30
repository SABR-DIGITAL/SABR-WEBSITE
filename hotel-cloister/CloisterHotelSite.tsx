import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import * as RouterDOM from 'react-router-dom';
const { Link, useLocation } = RouterDOM as any;
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Check, MapPin, Menu, Phone, X } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const BASE = '/demo/hotel-cloister';

const CLOISTER_IMAGES = {
  courtyard: '/images/hotel-demos/cloister-courtyard-hero.webp',
  suite: '/images/hotel-demos/cloister-suite-interior.webp',
  dining: '/images/hotel-demos/cloister-dining-room.webp',
};

if (typeof window !== 'undefined') {
  Object.values(CLOISTER_IMAGES).forEach((src, idx) => {
    const img = new Image();
    img.decoding = idx === 0 ? 'sync' : 'async';
    (img as any).fetchPriority = 'high';
    img.src = src;
    img.decode?.().catch(() => {});
  });
}

const CLOISTER_SUITES = [
  {
    code: '01',
    name: 'Courtyard Colonnade Suite',
    rate: '£420',
    area: '48 sq m',
    aspect: 'Private arched loggia overlooking the 28m reflection pool',
    summary:
      'Carved from pale Bath ashlar stone with wide-plank smoked oak, custom travertine vanity, and direct morning access to the warm outdoor courtyard waters.',
    image: CLOISTER_IMAGES.courtyard,
  },
  {
    code: '02',
    name: 'Valley Horizon Penthouse',
    rate: '£610',
    area: '74 sq m',
    aspect: 'Corner floor-to-ceiling glass across misty Somerset hills',
    summary:
      'An expansive travertine and lime-plaster residence featuring a low architectural platform bed, sunken stone soaking basin, and private sunset terrace.',
    image: CLOISTER_IMAGES.suite,
  },
  {
    code: '03',
    name: 'The Vaulted Residence',
    rate: '£790',
    area: '96 sq m',
    aspect: 'Private garden court & dedicated butler pantry',
    summary:
      'Designed for unhurried multi-night stays, pairing a separate stone-vaulted sitting room with bespoke Somerset botanical bathing rituals and in-suite dining.',
    image: CLOISTER_IMAGES.dining,
  },
];

const CLOISTER_THERMAL_STEPS = [
  {
    step: 'I',
    temp: '34°C',
    title: 'Colonnade Reflection Pool',
    detail: '28-metre open-air mineral lap pool bordered by warm Bath stone arches and olive trees.',
  },
  {
    step: 'II',
    temp: '42°C',
    title: 'Vaulted Limestone Tepidarium',
    detail: 'Radiant heated travertine benches and soft acoustic vaults designed for quiet stillness.',
  },
  {
    step: 'III',
    temp: '82°C',
    title: 'Cedar & Wild Thyme Dry Sauna',
    detail: 'Panoramic glass overlooking the walled orchard with hourly botanical steam infusions.',
  },
  {
    step: 'IV',
    temp: '11°C',
    title: 'Spring-Fed Cold Plunge',
    detail: 'Crisp Mendip limestone spring water for circulatory contrast and deep mental clarity.',
  },
];

const CLOISTER_TASTING = [
  { course: 'I', title: 'Cured Chalk-Stream Trout', note: 'Fermented gooseberry, smoked buttermilk, dill' },
  { course: 'II', title: 'Roasted Crown Prince Squash', note: 'Brown butter sabayon, toasted hazelnut, sage' },
  { course: 'III', title: 'Dry-Aged Somerset Venison Loin', note: 'Blackberry jus, charred celeriac, wild thyme' },
  { course: 'IV', title: 'Warm Honey & Buckwheat Madeleine', note: 'Cultured jersey cream, poached orchard pear' },
];

/* -------------------------------------------------------------------------- */
/* Reservation Modal                                                          */
/* -------------------------------------------------------------------------- */
const CloisterReserveModal: React.FC<{
  open: boolean;
  initialSuite?: string;
  onClose: () => void;
}> = ({ open, initialSuite, onClose }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [arrival, setArrival] = useState('2026-07-04');
  const [nights, setNights] = useState('2');
  const [suite, setSuite] = useState(initialSuite || CLOISTER_SUITES[1].name);
  const [sent, setSent] = useState(false);

  useEffect(() => {
    setSent(false);
    if (initialSuite) setSuite(initialSuite);
  }, [open, initialSuite]);

  if (!open || typeof document === 'undefined') return null;

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.includes('@')) return;
    setSent(true);
  };

  return createPortal(
    <div
      className="fixed inset-0 z-[9999] bg-[#1C1814]/70 backdrop-blur-xs flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg bg-[#F6F2EA] text-[#231E19] border border-[#DDD5C7] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="bg-[#231E19] text-[#F6F2EA] px-7 py-5 flex items-center justify-between">
          <div>
            <p className="text-[9.5px] uppercase tracking-[0.34em] text-[#C4B297] mb-1">
              The Cloister · Lansdown, Bath
            </p>
            <h3 className="font-cormorant text-2xl font-normal">Private Reservation Desk</h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close reservation modal"
            className="p-1.5 text-[#F6F2EA]/75 hover:text-white cursor-pointer"
          >
            <X size={20} strokeWidth={1.4} />
          </button>
        </div>

        <div className="p-7 sm:p-9">
          {sent ? (
            <div className="py-6 text-center">
              <div className="w-11 h-11 mx-auto mb-5 border border-[#8C7557] text-[#8C7557] flex items-center justify-center">
                <Check size={20} strokeWidth={1.6} />
              </div>
              <h4 className="font-cormorant text-3xl mb-3">Reservation Held</h4>
              <p className="text-[14px] text-[#5F564C] font-light leading-relaxed mb-7">
                Thank you, {name}. Our Bath concierge has received your enquiry for{' '}
                <span className="text-[#231E19]">{suite}</span> and will write to {email} within
                the hour.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="px-7 py-3 bg-[#231E19] text-[#F6F2EA] text-[10.5px] uppercase tracking-[0.28em] cursor-pointer"
              >
                Return to The Cloister
              </button>
            </div>
          ) : (
            <form onSubmit={submit} className="space-y-4">
              <div>
                <label className="block text-[10px] uppercase tracking-[0.24em] text-[#6E6356] mb-1.5">
                  Residence
                </label>
                <select
                  value={suite}
                  onChange={(e) => setSuite(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-white border border-[#DCD4C6] text-[13px] focus:outline-none focus:border-[#8C7557]"
                >
                  {CLOISTER_SUITES.map((s) => (
                    <option key={s.code} value={s.name}>
                      {s.name} — from {s.rate} / night
                    </option>
                  ))}
                </select>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] uppercase tracking-[0.24em] text-[#6E6356] mb-1.5">
                    Arrival
                  </label>
                  <input
                    type="date"
                    value={arrival}
                    onChange={(e) => setArrival(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-white border border-[#DCD4C6] text-[13px] focus:outline-none focus:border-[#8C7557]"
                    required
                  />
                </div>
                <div>
                  <label className="block text-[10px] uppercase tracking-[0.24em] text-[#6E6356] mb-1.5">
                    Nights
                  </label>
                  <select
                    value={nights}
                    onChange={(e) => setNights(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-white border border-[#DCD4C6] text-[13px] focus:outline-none focus:border-[#8C7557]"
                  >
                    <option value="1">1 Night</option>
                    <option value="2">2 Nights</option>
                    <option value="3">3 Nights</option>
                    <option value="5">5 Nights</option>
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] uppercase tracking-[0.24em] text-[#6E6356] mb-1.5">
                    Full Name
                  </label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Oliver Bennett"
                    className="w-full px-3.5 py-2.5 bg-white border border-[#DCD4C6] text-[13px] focus:outline-none focus:border-[#8C7557]"
                    required
                  />
                </div>
                <div>
                  <label className="block text-[10px] uppercase tracking-[0.24em] text-[#6E6356] mb-1.5">
                    Email
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="oliver@example.co.uk"
                    className="w-full px-3.5 py-2.5 bg-white border border-[#DCD4C6] text-[13px] focus:outline-none focus:border-[#8C7557]"
                    required
                  />
                </div>
              </div>
              <button
                type="submit"
                className="w-full py-3.5 bg-[#231E19] hover:bg-[#3A3128] text-[#F6F2EA] text-[10.5px] uppercase tracking-[0.28em] transition-colors cursor-pointer mt-2"
              >
                Request Reservation
              </button>
            </form>
          )}
        </div>
      </div>
    </div>,
    document.body
  );
};

/* -------------------------------------------------------------------------- */
/* Shared Shell                                                               */
/* -------------------------------------------------------------------------- */
const CloisterShell: React.FC<{
  children: React.ReactNode;
  onReserve: (suite?: string) => void;
}> = ({ children, onReserve }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  const links = [
    { label: 'House', to: BASE },
    { label: 'Suites', to: `${BASE}/suites` },
    { label: 'Thermal Baths', to: `${BASE}/spa` },
    { label: 'Vaulted Dining', to: `${BASE}/dining` },
  ];

  const header =
    typeof document !== 'undefined'
      ? createPortal(
          <>
            <header
              className="fixed top-0 left-0 right-0 z-[800] h-16 bg-[#F6F2EA]/95 backdrop-blur-md border-b border-[#E3DCCF]"
              style={{ transform: 'translate3d(0,0,0)' }}
            >
              <div className="h-full max-w-[1380px] mx-auto px-5 sm:px-10 flex items-center justify-between">
                <Link
                  to={BASE}
                  className="font-cormorant text-[18px] sm:text-[20px] uppercase tracking-[0.34em] text-[#231E19] font-medium"
                >
                  THE CLOISTER
                </Link>

                <nav className="hidden md:flex items-center gap-9">
                  {links.map((item) => {
                    const active = location.pathname === item.to;
                    return (
                      <Link
                        key={item.to}
                        to={item.to}
                        className={`text-[10.5px] uppercase tracking-[0.28em] transition-colors ${
                          active
                            ? 'text-[#231E19] font-semibold'
                            : 'text-[#6D6357] hover:text-[#231E19]'
                        }`}
                      >
                        {item.label}
                      </Link>
                    );
                  })}
                </nav>

                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => onReserve()}
                    className="px-5 py-2.5 bg-[#231E19] hover:bg-[#3E352B] text-[#F6F2EA] text-[10px] uppercase tracking-[0.26em] transition-colors cursor-pointer"
                  >
                    Reserve
                  </button>
                  <button
                    type="button"
                    onClick={() => setMenuOpen(true)}
                    aria-label="Open menu"
                    className="md:hidden p-2 text-[#231E19] cursor-pointer"
                  >
                    <Menu size={20} strokeWidth={1.5} />
                  </button>
                </div>
              </div>
            </header>

            {menuOpen && (
              <div className="fixed inset-0 z-[950] bg-[#231E19] text-[#F6F2EA] p-8 flex flex-col justify-between md:hidden">
                <div className="flex items-center justify-between border-b border-white/15 pb-6">
                  <span className="font-cormorant text-lg uppercase tracking-[0.32em]">
                    THE CLOISTER
                  </span>
                  <button
                    type="button"
                    onClick={() => setMenuOpen(false)}
                    aria-label="Close menu"
                    className="p-1.5 text-white/80 cursor-pointer"
                  >
                    <X size={22} strokeWidth={1.4} />
                  </button>
                </div>
                <nav className="flex flex-col gap-6 my-auto">
                  {links.map((item) => (
                    <Link
                      key={item.to}
                      to={item.to}
                      onClick={() => setMenuOpen(false)}
                      className="font-cormorant text-3xl text-[#F6F2EA] tracking-wide"
                    >
                      {item.label}
                    </Link>
                  ))}
                </nav>
                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    onReserve();
                  }}
                  className="w-full py-3.5 border border-[#C4B297] text-[#F6F2EA] text-[11px] uppercase tracking-[0.28em]"
                >
                  Reserve a Stay
                </button>
              </div>
            )}
          </>,
          document.body
        )
      : null;

  return (
    <div className="min-h-screen bg-[#F6F2EA] text-[#231E19] pt-16 selection:bg-[#231E19] selection:text-[#F6F2EA]">
      {header}
      <main>{children}</main>
      <footer className="bg-[#231E19] text-[#EAE3D7]/75 py-16 sm:py-20 px-6 sm:px-10">
        <div className="max-w-[1260px] mx-auto grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          <div className="md:col-span-5 space-y-4">
            <p className="font-cormorant text-2xl uppercase tracking-[0.32em] text-[#F6F2EA]">
              THE CLOISTER
            </p>
            <p className="text-[13.5px] font-light leading-relaxed max-w-sm text-[#EAE3D7]/65">
              Twenty-four Bath limestone residences, a 28-metre colonnade reflection pool, and
              vaulted Somerset dining on the crest of Lansdown Hill.
            </p>
          </div>
          <div className="md:col-span-3 space-y-2.5">
            <p className="text-[10px] uppercase tracking-[0.32em] text-[#B69F7D] mb-4">
              Sanctuary
            </p>
            {links.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="block text-[12px] uppercase tracking-[0.22em] hover:text-white transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </div>
          <div className="md:col-span-4 space-y-3 text-[13px] font-light">
            <p className="text-[10px] uppercase tracking-[0.32em] text-[#B69F7D] mb-4">
              Concierge
            </p>
            <p className="flex items-start gap-2.5">
              <MapPin size={15} className="mt-0.5 shrink-0 text-[#B69F7D]" />
              <span>Lansdown Ridge, Bath, Somerset, BA1 9BT</span>
            </p>
            <p className="flex items-center gap-2.5">
              <Phone size={15} className="shrink-0 text-[#B69F7D]" />
              <span>01225 480 912</span>
            </p>
          </div>
        </div>
        <div className="max-w-[1260px] mx-auto pt-8 flex flex-col sm:flex-row justify-between gap-4 text-[10px] uppercase tracking-[0.26em] text-[#EAE3D7]/45">
          <span>© {new Date().getFullYear()} The Cloister, Bath</span>
          <span>Architectural Hotel & Thermal Sanctuary</span>
        </div>
      </footer>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* PAGE 1: HOME                                                               */
/* -------------------------------------------------------------------------- */
export const CloisterHome: React.FC = () => {
  const [reserveModal, setReserveModal] = useState<{ open: boolean; suite?: string }>({
    open: false,
  });
  const [activeSuiteIdx, setActiveSuiteIdx] = useState(1);
  const heroImgRef = useRef<HTMLImageElement>(null);
  const heroSectionRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    if (typeof window === 'undefined' || window.innerWidth < 1024) return;
    if (!heroSectionRef.current || !heroImgRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        heroImgRef.current,
        { scale: 1.05, y: 0 },
        {
          scale: 1.12,
          y: 44,
          ease: 'none',
          scrollTrigger: {
            trigger: heroSectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.8,
          },
        }
      );
    }, heroSectionRef);
    return () => ctx.revert();
  }, []);

  const selectedSuite = CLOISTER_SUITES[activeSuiteIdx];

  return (
    <CloisterShell onReserve={(suite) => setReserveModal({ open: true, suite })}>
      {/* FULL-BLEED ARCHITECTURAL COLONNADE HERO */}
      <section
        ref={heroSectionRef}
        className="relative w-full h-[82vh] lg:h-[calc(100vh-4rem)] min-h-[540px] max-h-[940px] overflow-hidden bg-[#231E19] flex items-end"
      >
        <img
          ref={heroImgRef}
          src={CLOISTER_IMAGES.courtyard}
          alt="The Cloister Bath limestone colonnade courtyard and reflective lap pool"
          loading="eager"
          decoding="async"
          className="absolute inset-0 w-full h-full object-cover object-center will-change-transform"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1A1511]/72 via-[#1A1511]/18 to-transparent" />

        <div className="relative z-10 w-full max-w-[1320px] mx-auto px-6 sm:px-10 pb-14 sm:pb-20 flex flex-col lg:flex-row lg:items-end justify-between gap-8 text-[#F6F2EA]">
          <div className="max-w-2xl">
            <p className="text-[10.5px] uppercase tracking-[0.38em] text-[#DECBB0] mb-4">
              Lansdown Ridge · Bath
            </p>
            <h1 className="font-cormorant text-[clamp(2.5rem,5.4vw,4.6rem)] font-normal leading-[1.03] tracking-[-0.01em] mb-5">
              Warm stone, still water & open horizon.
            </h1>
            <p className="text-[14.5px] sm:text-[15.5px] text-[#F6F2EA]/85 font-light max-w-lg leading-relaxed">
              An architectural sanctuary of twenty-four limestone suites arranged around a heated
              mineral courtyard pool overlooking the Somerset valley.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setReserveModal({ open: true })}
            className="self-start lg:self-end group inline-flex items-center gap-4 px-7 py-4 bg-[#F6F2EA] text-[#231E19] hover:bg-[#DECBB0] text-[10.5px] uppercase tracking-[0.28em] transition-colors cursor-pointer shrink-0"
          >
            <span>Reserve Your Stay</span>
            <ArrowRight
              size={14}
              strokeWidth={1.6}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </button>
        </div>
      </section>

      {/* QUIET ARCHITECTURAL SUMMARY STRIP */}
      <section className="border-b border-[#E3DCCF] py-16 sm:py-24 px-6 sm:px-10">
        <div className="max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-4">
            <p className="text-[10.5px] uppercase tracking-[0.36em] text-[#8C7557]">
              Architecture of Rest
            </p>
          </div>
          <div className="lg:col-span-8 space-y-8">
            <p className="font-cormorant text-[clamp(1.75rem,3vw,2.6rem)] leading-[1.28] text-[#231E19]">
              Built exclusively from hand-dressed Bath ashlar, raw travertine, and pale English
              oak, every proportion of The Cloister is calibrated to slow the pulse.
            </p>
            <div className="grid grid-cols-3 gap-6 pt-6 border-t border-[#E3DCCF]">
              {[
                { num: '24', label: 'Limestone Suites' },
                { num: '28m', label: 'Thermal Pool' },
                { num: '14', label: 'Private Acres' },
              ].map((stat) => (
                <div key={stat.label}>
                  <p className="font-cormorant text-3xl sm:text-4xl text-[#231E19]">{stat.num}</p>
                  <p className="text-[10px] uppercase tracking-[0.26em] text-[#7A6F62] mt-1">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* INTERACTIVE SUITE SHOWCASE */}
      <section className="py-20 sm:py-28 px-6 sm:px-10 bg-[#EFEAE0]">
        <div className="max-w-[1260px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5 space-y-6">
            <p className="text-[10.5px] uppercase tracking-[0.36em] text-[#8C7557]">
              Suites & Residences
            </p>
            <div className="divide-y divide-[#DDD5C7] border-y border-[#DDD5C7]">
              {CLOISTER_SUITES.map((s, idx) => (
                <button
                  key={s.code}
                  type="button"
                  onClick={() => setActiveSuiteIdx(idx)}
                  className="w-full py-5 text-left flex items-baseline justify-between gap-4 cursor-pointer group"
                >
                  <div className="flex items-baseline gap-4">
                    <span className="text-[11px] tracking-[0.26em] text-[#8C7557]">{s.code}</span>
                    <span
                      className={`font-cormorant text-2xl transition-colors ${
                        activeSuiteIdx === idx
                          ? 'text-[#231E19]'
                          : 'text-[#847A6E] group-hover:text-[#231E19]'
                      }`}
                    >
                      {s.name}
                    </span>
                  </div>
                  <span className="text-[11px] uppercase tracking-[0.2em] text-[#6D6357]">
                    {s.rate}
                  </span>
                </button>
              ))}
            </div>

            <div className="pt-2 space-y-4">
              <p className="text-[11px] uppercase tracking-[0.24em] text-[#8C7557]">
                {selectedSuite.area} · {selectedSuite.aspect}
              </p>
              <p className="text-[14.5px] text-[#595046] font-light leading-[1.85]">
                {selectedSuite.summary}
              </p>
              <div className="flex flex-wrap gap-4 pt-2">
                <button
                  type="button"
                  onClick={() => setReserveModal({ open: true, suite: selectedSuite.name })}
                  className="px-6 py-3 bg-[#231E19] hover:bg-[#3A3128] text-[#F6F2EA] text-[10.5px] uppercase tracking-[0.26em] transition-colors cursor-pointer"
                >
                  Reserve Suite
                </button>
                <Link
                  to={`${BASE}/suites`}
                  className="px-6 py-3 border border-[#8C7557]/60 text-[#231E19] hover:bg-[#231E19] hover:text-[#F6F2EA] text-[10.5px] uppercase tracking-[0.26em] transition-colors"
                >
                  All Suites
                </Link>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="overflow-hidden aspect-[4/3] bg-[#DED7CA]">
              <img
                src={selectedSuite.image}
                alt={selectedSuite.name}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover object-center transition-all duration-700"
              />
            </div>
          </div>
        </div>
      </section>

      {/* VAULTED DINING ROOM FEATURE */}
      <section className="py-20 sm:py-28 px-6 sm:px-10">
        <div className="max-w-[1260px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 overflow-hidden aspect-[4/3] bg-[#E2DBCE]">
            <img
              src={CLOISTER_IMAGES.dining}
              alt="Vaulted limestone dining room at The Cloister"
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover object-center"
            />
          </div>
          <div className="lg:col-span-5 space-y-6">
            <p className="text-[10.5px] uppercase tracking-[0.36em] text-[#8C7557]">
              The Vaulted Kitchen
            </p>
            <h2 className="font-cormorant text-[clamp(2rem,3.4vw,3rem)] font-normal leading-[1.12]">
              Sunlit arches & Somerset tasting menus.
            </h2>
            <p className="text-[14.5px] text-[#595046] font-light leading-[1.85]">
              Under soaring Bath limestone vaults, our kitchen serves an unhurried four-course
              tasting menu drawn from our walled kitchen garden, Mendip herds, and West Country
              day-boats.
            </p>
            <div className="space-y-3 pt-2 border-t border-[#E3DCCF]">
              {CLOISTER_TASTING.map((item) => (
                <div key={item.course} className="flex items-baseline gap-4 pt-2">
                  <span className="font-cormorant italic text-[#8C7557] w-5">{item.course}</span>
                  <div>
                    <p className="text-[13.5px] text-[#231E19]">{item.title}</p>
                    <p className="text-[12px] text-[#7B7063] font-light">{item.note}</p>
                  </div>
                </div>
              ))}
            </div>
            <Link
              to={`${BASE}/dining`}
              className="inline-flex items-center gap-3 text-[10.5px] uppercase tracking-[0.28em] text-[#231E19] border-b border-[#231E19]/50 pb-1.5 hover:border-[#231E19] pt-2"
            >
              <span>Explore Dining</span>
              <ArrowRight size={13} strokeWidth={1.6} />
            </Link>
          </div>
        </div>
      </section>

      {/* THERMAL CIRCUIT BAND */}
      <section className="bg-[#231E19] text-[#F6F2EA] py-20 sm:py-28 px-6 sm:px-10">
        <div className="max-w-[1260px] mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 mb-12 border-b border-white/12">
            <div>
              <p className="text-[10.5px] uppercase tracking-[0.36em] text-[#C4B297] mb-3">
                The Thermal Circuit
              </p>
              <h2 className="font-cormorant text-[clamp(2rem,3.6vw,3.1rem)] font-normal">
                Four temperatures of limestone calm.
              </h2>
            </div>
            <Link
              to={`${BASE}/spa`}
              className="text-[10.5px] uppercase tracking-[0.28em] text-[#DECBB0] hover:text-white inline-flex items-center gap-3"
            >
              <span>Thermal Sanctuary</span>
              <ArrowRight size={13} strokeWidth={1.6} />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {CLOISTER_THERMAL_STEPS.map((item) => (
              <div key={item.step} className="space-y-4">
                <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.26em] text-[#C4B297]">
                  <span>{item.step}</span>
                  <span>{item.temp}</span>
                </div>
                <h3 className="font-cormorant text-2xl font-normal text-[#F6F2EA]">
                  {item.title}
                </h3>
                <p className="text-[13.5px] text-[#EAE3D7]/65 font-light leading-relaxed">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CloisterReserveModal
        open={reserveModal.open}
        initialSuite={reserveModal.suite}
        onClose={() => setReserveModal({ open: false })}
      />
    </CloisterShell>
  );
};

/* -------------------------------------------------------------------------- */
/* SUBPAGES FOR OPTION 02                                                     */
/* -------------------------------------------------------------------------- */
export const CloisterSuites: React.FC = () => {
  const [reserveModal, setReserveModal] = useState<{ open: boolean; suite?: string }>({
    open: false,
  });

  return (
    <CloisterShell onReserve={(suite) => setReserveModal({ open: true, suite })}>
      <section className="py-20 sm:py-28 px-6 sm:px-10 max-w-[1260px] mx-auto">
        <p className="text-[10.5px] uppercase tracking-[0.36em] text-[#8C7557] mb-4">
          Twenty-Four Residences
        </p>
        <h1 className="font-cormorant text-[clamp(2.4rem,4.5vw,3.9rem)] font-normal leading-[1.08] mb-14 max-w-2xl">
          Honed travertine, quiet light & open valley views.
        </h1>

        <div className="space-y-20">
          {CLOISTER_SUITES.map((s, idx) => (
            <div
              key={s.code}
              className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center pb-20 border-b border-[#E3DCCF] last:border-b-0"
            >
              <div className={`lg:col-span-7 ${idx % 2 === 1 ? 'lg:order-2' : ''}`}>
                <div className="aspect-[16/10] overflow-hidden bg-[#DFD8CB]">
                  <img
                    src={s.image}
                    alt={s.name}
                    className="w-full h-full object-cover object-center"
                  />
                </div>
              </div>
              <div className={`lg:col-span-5 space-y-5 ${idx % 2 === 1 ? 'lg:order-1' : ''}`}>
                <p className="text-[10.5px] uppercase tracking-[0.3em] text-[#8C7557]">
                  {s.code} · {s.area} · From {s.rate} / Night
                </p>
                <h2 className="font-cormorant text-3xl sm:text-4xl font-normal">{s.name}</h2>
                <p className="text-[14.5px] text-[#595046] font-light leading-[1.85]">
                  {s.summary}
                </p>
                <p className="text-[12.5px] text-[#7D7265] font-light">{s.aspect}</p>
                <button
                  type="button"
                  onClick={() => setReserveModal({ open: true, suite: s.name })}
                  className="px-7 py-3 bg-[#231E19] hover:bg-[#3A3128] text-[#F6F2EA] text-[10.5px] uppercase tracking-[0.26em] transition-colors cursor-pointer"
                >
                  Reserve {s.name}
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
      <CloisterReserveModal
        open={reserveModal.open}
        initialSuite={reserveModal.suite}
        onClose={() => setReserveModal({ open: false })}
      />
    </CloisterShell>
  );
};

export const CloisterSpa: React.FC = () => {
  const [reserveModal, setReserveModal] = useState<{ open: boolean; suite?: string }>({
    open: false,
  });

  return (
    <CloisterShell onReserve={(suite) => setReserveModal({ open: true, suite })}>
      <section className="py-20 sm:py-28 px-6 sm:px-10 max-w-[1260px] mx-auto">
        <p className="text-[10.5px] uppercase tracking-[0.36em] text-[#8C7557] mb-4">
          Thermal Sanctuary
        </p>
        <h1 className="font-cormorant text-[clamp(2.4rem,4.5vw,3.9rem)] font-normal leading-[1.08] mb-10 max-w-2xl">
          The Colonnade Baths.
        </h1>
        <div className="aspect-[16/9] overflow-hidden mb-14 bg-[#DFD8CB]">
          <img
            src={CLOISTER_IMAGES.courtyard}
            alt="The Cloister open-air colonnade pool"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {CLOISTER_THERMAL_STEPS.map((item) => (
            <div key={item.step} className="bg-white border border-[#E3DCCF] p-7 space-y-3">
              <div className="flex justify-between text-[10.5px] uppercase tracking-[0.26em] text-[#8C7557]">
                <span>{item.step}</span>
                <span>{item.temp}</span>
              </div>
              <h2 className="font-cormorant text-2xl">{item.title}</h2>
              <p className="text-[13.5px] text-[#5F564C] font-light leading-relaxed">
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </section>
      <CloisterReserveModal
        open={reserveModal.open}
        initialSuite={reserveModal.suite}
        onClose={() => setReserveModal({ open: false })}
      />
    </CloisterShell>
  );
};

export const CloisterDining: React.FC = () => {
  const [reserveModal, setReserveModal] = useState<{ open: boolean; suite?: string }>({
    open: false,
  });

  return (
    <CloisterShell onReserve={(suite) => setReserveModal({ open: true, suite })}>
      <section className="py-20 sm:py-28 px-6 sm:px-10 max-w-[1160px] mx-auto">
        <p className="text-[10.5px] uppercase tracking-[0.36em] text-[#8C7557] mb-4">
          Vaulted Dining Room
        </p>
        <h1 className="font-cormorant text-[clamp(2.4rem,4.5vw,3.9rem)] font-normal leading-[1.08] mb-10 max-w-2xl">
          Seasonal Somerset Tasting · £95 per guest.
        </h1>
        <div className="aspect-[16/9] overflow-hidden mb-14 bg-[#DFD8CB]">
          <img
            src={CLOISTER_IMAGES.dining}
            alt="Vaulted limestone arches in The Cloister dining room"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="bg-white border border-[#E3DCCF] p-8 sm:p-14 space-y-6">
          {CLOISTER_TASTING.map((item) => (
            <div
              key={item.course}
              className="flex items-baseline gap-6 pb-6 border-b border-[#EFEAE0] last:border-b-0 last:pb-0"
            >
              <span className="font-cormorant italic text-xl text-[#8C7557] w-6">
                {item.course}
              </span>
              <div>
                <h2 className="font-cormorant text-2xl text-[#231E19]">{item.title}</h2>
                <p className="text-[14px] text-[#6A6054] font-light mt-1">{item.note}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
      <CloisterReserveModal
        open={reserveModal.open}
        initialSuite={reserveModal.suite}
        onClose={() => setReserveModal({ open: false })}
      />
    </CloisterShell>
  );
};

export default CloisterHome;
