import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import * as RouterDOM from 'react-router-dom';
const { Link, useLocation } = RouterDOM as any;
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowRight,
  Calendar,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Mail,
  MapPin,
  Phone,
  Sparkles,
  X,
} from 'lucide-react';
import {
  WEIR_EXPLORE_PLACES,
  WEIR_HERO_SLIDES,
  WEIR_IMAGES,
  WEIR_MENUS,
  WEIR_ROOMS,
  WEIR_SPA_RITUALS,
  WEIR_USEFUL_INFO,
  type WeirRoom,
} from './weirData';

gsap.registerPlugin(ScrollTrigger);

const BASE = '/demo/hotel-weir';

/* -------------------------------------------------------------------------- */
/* Minimal Architectural Line-Art Emblem (Arched Bridge & Riverside Window)    */
/* -------------------------------------------------------------------------- */
const WeirArchEmblem: React.FC<{ className?: string }> = ({ className = 'w-8 h-8' }) => (
  <svg
    viewBox="0 0 64 56"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    {/* Delicate arched limestone window / bridge silhouette */}
    <path
      d="M10 46V26C10 13.85 19.85 4 32 4C44.15 4 54 13.85 54 26V46"
      stroke="currentColor"
      strokeWidth="1.4"
    />
    <path
      d="M16 46V27C16 18.16 23.16 11 32 11C40.84 11 48 18.16 48 27V46"
      stroke="currentColor"
      strokeWidth="1.1"
    />
    <line x1="32" y1="11" x2="32" y2="46" stroke="currentColor" strokeWidth="1.1" />
    <line x1="16" y1="29" x2="48" y2="29" stroke="currentColor" strokeWidth="1.1" />
    <line x1="6" y1="46" x2="58" y2="46" stroke="currentColor" strokeWidth="1.3" />
    <path
      d="M14 51.5C20 49.5 26 53.5 32 51.5C38 49.5 44 53.5 50 51.5"
      stroke="currentColor"
      strokeWidth="1.1"
      strokeLinecap="round"
    />
  </svg>
);

/* -------------------------------------------------------------------------- */
/* Scroll-Linked Offset Stone Slab + Vertical Side-Title Editorial Block      */
/* -------------------------------------------------------------------------- */
interface EditorialBlockProps {
  sideTitle: string;
  heading: string;
  eyebrow?: string;
  body: string;
  secondaryBody?: string;
  image: string;
  imageAlt: string;
  imageSide: 'left' | 'right';
  ctaLabel?: string;
  ctaTo?: string;
  onCtaClick?: () => void;
  secondaryCtaLabel?: string;
  onSecondaryCtaClick?: () => void;
  metaLine?: string;
}

const EditorialOffsetBlock: React.FC<EditorialBlockProps> = ({
  sideTitle,
  heading,
  eyebrow,
  body,
  secondaryBody,
  image,
  imageAlt,
  imageSide,
  ctaLabel,
  ctaTo,
  onCtaClick,
  secondaryCtaLabel,
  onSecondaryCtaClick,
  metaLine,
}) => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const photoWrapRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const slabRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const reduceMotion =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion) return;

    const isDesktop =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(min-width: 1024px)').matches;

    const ctx = gsap.context(() => {
      // Subtle entrance reveal for copy and image
      if (textRef.current) {
        gsap.fromTo(
          textRef.current,
          { opacity: 0, y: 26 },
          {
            opacity: 1,
            y: 0,
            duration: 0.9,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: section,
              start: 'top 84%',
              once: true,
            },
          }
        );
      }

      if (photoWrapRef.current) {
        gsap.fromTo(
          photoWrapRef.current,
          { opacity: 0, y: isDesktop ? 32 : 20 },
          {
            opacity: 1,
            y: 0,
            duration: 1,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: section,
              start: 'top 86%',
              once: true,
            },
          }
        );
      }

      // Signature scroll-linked photo + offset limestone backing counter-parallax (matching video)
      if (isDesktop && imgRef.current && slabRef.current && photoWrapRef.current) {
        gsap.fromTo(
          photoWrapRef.current,
          { y: 24 },
          {
            y: -24,
            ease: 'none',
            scrollTrigger: {
              trigger: section,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.9,
            },
          }
        );

        gsap.fromTo(
          imgRef.current,
          { scale: 1.07, y: -12 },
          {
            scale: 1.01,
            y: 12,
            ease: 'none',
            scrollTrigger: {
              trigger: section,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.9,
            },
          }
        );

        gsap.fromTo(
          slabRef.current,
          { y: -18 },
          {
            y: 26,
            ease: 'none',
            scrollTrigger: {
              trigger: section,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 1.1,
            },
          }
        );
      }
    }, section);

    return () => ctx.revert();
  }, []);

  const isImgLeft = imageSide === 'left';

  return (
    <section ref={sectionRef} className="py-16 sm:py-24 lg:py-32 px-6 sm:px-10 lg:px-16">
      <div className="max-w-[1220px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        {/* PHOTO + OFFSET LIMESTONE BACKING SLAB */}
        <div
          className={`lg:col-span-7 relative ${
            isImgLeft ? 'lg:order-1' : 'lg:order-2'
          }`}
        >
          <div className="relative px-4 sm:px-7 pt-5 pb-6">
            {/* Pale offset stone backing slab */}
            <div
              ref={slabRef}
              aria-hidden="true"
              className={`absolute top-0 bottom-0 w-[86%] bg-[#E7E4DC] pointer-events-none ${
                isImgLeft ? 'left-0' : 'right-0'
              }`}
            />

            {/* Crisp rectangular photo frame */}
            <div
              ref={photoWrapRef}
              className="relative z-10 overflow-hidden aspect-[4/3] bg-[#DCD8CE] shadow-[0_24px_60px_-36px_rgba(37,42,41,0.32)]"
            >
              <img
                ref={imgRef}
                src={image}
                alt={imageAlt}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover object-center block will-change-transform"
              />
            </div>
          </div>
        </div>

        {/* TEXT BOX WITH VERTICAL ROTATED SIDE TITLE */}
        <div
          ref={textRef}
          className={`lg:col-span-5 ${
            isImgLeft ? 'lg:order-2' : 'lg:order-1'
          }`}
        >
          <div className="flex items-start gap-5 sm:gap-7">
            {/* Vertical Side Title Column */}
            <div className="shrink-0 flex flex-col items-center pt-1 select-none">
              <span
                className="text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.38em] text-[#4C5856] whitespace-nowrap"
                style={{
                  writingMode: 'vertical-rl',
                  transform: 'rotate(180deg)',
                }}
              >
                {sideTitle}
              </span>
              <span className="mt-4 w-px h-14 bg-[#4C5856]/30 block" />
            </div>

            {/* Clean Editorial Copy */}
            <div className="flex-1 min-w-0 pt-0.5">
              {eyebrow && (
                <p className="text-[10px] uppercase tracking-[0.3em] text-[#7D8481] mb-3">
                  {eyebrow}
                </p>
              )}
              <h2 className="font-cormorant text-[clamp(1.85rem,3vw,2.65rem)] font-normal text-[#252A29] leading-[1.15] tracking-[-0.01em] mb-5">
                {heading}
              </h2>
              {metaLine && (
                <p className="text-[11px] uppercase tracking-[0.24em] text-[#4C5856] mb-5 pb-4 border-b border-[#DEDBD2]">
                  {metaLine}
                </p>
              )}
              <p className="text-[14.5px] sm:text-[15px] text-[#5B6260] font-light leading-[1.85] mb-5">
                {body}
              </p>
              {secondaryBody && (
                <p className="text-[14px] text-[#6B726F] font-light leading-[1.8] mb-7">
                  {secondaryBody}
                </p>
              )}

              {/* Crisp Architectural Rectangular Action Row */}
              {(ctaLabel || secondaryCtaLabel) && (
                <div className="flex flex-wrap items-center gap-4 pt-2">
                  {ctaLabel && ctaTo && (
                    <Link
                      to={ctaTo}
                      className="group inline-flex items-center gap-4 px-6 py-3 border border-[#4C5856]/55 text-[#313938] hover:bg-[#4C5856] hover:text-white hover:border-[#4C5856] text-[10.5px] uppercase tracking-[0.26em] transition-colors duration-300"
                    >
                      <span>{ctaLabel}</span>
                      <ArrowRight
                        size={13}
                        strokeWidth={1.6}
                        className="transition-transform duration-300 group-hover:translate-x-1"
                      />
                    </Link>
                  )}
                  {ctaLabel && !ctaTo && onCtaClick && (
                    <button
                      type="button"
                      onClick={onCtaClick}
                      className="group inline-flex items-center gap-4 px-6 py-3 bg-[#4C5856] hover:bg-[#37413F] text-white text-[10.5px] uppercase tracking-[0.26em] transition-colors duration-300 cursor-pointer"
                    >
                      <span>{ctaLabel}</span>
                      <ArrowRight
                        size={13}
                        strokeWidth={1.6}
                        className="transition-transform duration-300 group-hover:translate-x-1"
                      />
                    </button>
                  )}
                  {secondaryCtaLabel && onSecondaryCtaClick && (
                    <button
                      type="button"
                      onClick={onSecondaryCtaClick}
                      className="inline-flex items-center gap-2 px-5 py-3 border border-[#C9C5BB] text-[#4C5856] hover:border-[#4C5856] hover:text-[#252A29] text-[10.5px] uppercase tracking-[0.24em] transition-colors duration-300 cursor-pointer"
                    >
                      <span>{secondaryCtaLabel}</span>
                    </button>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

/* -------------------------------------------------------------------------- */
/* Booking & Voucher Interactive Modal                                        */
/* -------------------------------------------------------------------------- */
interface BookingModalProps {
  open: boolean;
  mode: 'stay' | 'table' | 'spa' | 'voucher';
  preselect?: string;
  onClose: () => void;
}

const WeirBookingModal: React.FC<BookingModalProps> = ({
  open,
  mode,
  preselect,
  onClose,
}) => {
  const [activeTab, setActiveTab] = useState<'stay' | 'table' | 'spa' | 'voucher'>(mode);
  const [guestName, setGuestName] = useState('');
  const [guestEmail, setGuestEmail] = useState('');
  const [checkIn, setCheckIn] = useState('2026-06-14');
  const [nights, setNights] = useState('2');
  const [guests, setGuests] = useState('2');
  const [selection, setSelection] = useState(preselect || WEIR_ROOMS[1].name);
  const [voucherAmount, setVoucherAmount] = useState('£250');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setActiveTab(mode);
    setSubmitted(false);
    if (preselect) setSelection(preselect);
  }, [mode, preselect, open]);

  if (!open || typeof document === 'undefined') return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!guestName.trim() || !guestEmail.includes('@')) return;
    setSubmitted(true);
  };

  return createPortal(
    <div
      className="fixed inset-0 z-[9999] bg-[#222827]/65 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label="Reservations at The Weir House"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-xl bg-[#F7F6F2] text-[#252A29] border border-[#DFDDD5] shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Slate Strip */}
        <div className="bg-[#4C5856] text-white px-7 py-5 flex items-center justify-between">
          <div>
            <p className="text-[9.5px] uppercase tracking-[0.34em] text-white/75 mb-1">
              The Weir House · Bibury
            </p>
            <h3 className="font-cormorant text-2xl font-normal tracking-wide">
              {activeTab === 'voucher'
                ? 'Gift Vouchers'
                : activeTab === 'table'
                ? 'Reserve a Table'
                : activeTab === 'spa'
                ? 'Thermal Spa Enquiry'
                : 'Book Your Stay'}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close booking dialog"
            className="p-2 text-white/80 hover:text-white transition-colors cursor-pointer"
          >
            <X size={20} strokeWidth={1.5} />
          </button>
        </div>

        {/* Mode Switcher */}
        <div className="grid grid-cols-4 border-b border-[#E1DFD7] bg-white">
          {(
            [
              { id: 'stay', label: 'Rooms' },
              { id: 'table', label: 'Dining' },
              { id: 'spa', label: 'Spa' },
              { id: 'voucher', label: 'Vouchers' },
            ] as const
          ).map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => {
                setActiveTab(t.id);
                setSubmitted(false);
              }}
              className={`py-3 text-[10px] uppercase tracking-[0.22em] transition-colors cursor-pointer ${
                activeTab === t.id
                  ? 'bg-[#F7F6F2] text-[#252A29] font-semibold border-b-2 border-[#4C5856]'
                  : 'text-[#7A817E] hover:text-[#252A29]'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        <div className="p-7 sm:p-9">
          {submitted ? (
            <div className="py-8 text-center">
              <div className="w-12 h-12 mx-auto mb-5 border border-[#4C5856] flex items-center justify-center text-[#4C5856]">
                <Check size={22} strokeWidth={1.6} />
              </div>
              <h4 className="font-cormorant text-3xl text-[#252A29] mb-3">
                Enquiry Received
              </h4>
              <p className="text-[14px] text-[#5B6260] font-light leading-relaxed max-w-sm mx-auto mb-7">
                Thank you, {guestName}. Our reception desk at Bibury has registered your{' '}
                {activeTab === 'voucher' ? `gift voucher (${voucherAmount})` : activeTab}{' '}
                request and will confirm details shortly at{' '}
                <span className="text-[#252A29]">{guestEmail}</span>.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="px-7 py-3 bg-[#4C5856] text-white text-[10.5px] uppercase tracking-[0.26em] hover:bg-[#3A4442] transition-colors cursor-pointer"
              >
                Return to The Weir House
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              {activeTab === 'voucher' ? (
                <div>
                  <label className="block text-[10px] uppercase tracking-[0.24em] text-[#5E6664] mb-2.5">
                    Select Gift Value
                  </label>
                  <div className="grid grid-cols-4 gap-2.5">
                    {['£100', '£250', '£400', '£650'].map((amt) => (
                      <button
                        key={amt}
                        type="button"
                        onClick={() => setVoucherAmount(amt)}
                        className={`py-2.5 text-[12px] tracking-[0.14em] border transition-colors cursor-pointer ${
                          voucherAmount === amt
                            ? 'bg-[#4C5856] text-white border-[#4C5856]'
                            : 'bg-white text-[#3B4442] border-[#DCD9D0] hover:border-[#4C5856]'
                        }`}
                      >
                        {amt}
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-[10px] uppercase tracking-[0.22em] text-[#5E6664] mb-1.5">
                      Date
                    </label>
                    <input
                      type="date"
                      value={checkIn}
                      onChange={(e) => setCheckIn(e.target.value)}
                      className="w-full px-3.5 py-2.5 bg-white border border-[#DAD7CE] text-[13px] text-[#252A29] focus:outline-none focus:border-[#4C5856]"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] uppercase tracking-[0.22em] text-[#5E6664] mb-1.5">
                      {activeTab === 'stay' ? 'Nights' : 'Time'}
                    </label>
                    {activeTab === 'stay' ? (
                      <select
                        value={nights}
                        onChange={(e) => setNights(e.target.value)}
                        className="w-full px-3.5 py-2.5 bg-white border border-[#DAD7CE] text-[13px] text-[#252A29] focus:outline-none focus:border-[#4C5856]"
                      >
                        <option value="1">1 Night</option>
                        <option value="2">2 Nights</option>
                        <option value="3">3 Nights</option>
                        <option value="4">4+ Nights</option>
                      </select>
                    ) : (
                      <select
                        value={nights}
                        onChange={(e) => setNights(e.target.value)}
                        className="w-full px-3.5 py-2.5 bg-white border border-[#DAD7CE] text-[13px] text-[#252A29] focus:outline-none focus:border-[#4C5856]"
                      >
                        <option value="10:30">10:30am</option>
                        <option value="12:30">12:30pm</option>
                        <option value="19:00">7:00pm</option>
                        <option value="20:15">8:15pm</option>
                      </select>
                    )}
                  </div>
                  <div>
                    <label className="block text-[10px] uppercase tracking-[0.22em] text-[#5E6664] mb-1.5">
                      Guests
                    </label>
                    <select
                      value={guests}
                      onChange={(e) => setGuests(e.target.value)}
                      className="w-full px-3.5 py-2.5 bg-white border border-[#DAD7CE] text-[13px] text-[#252A29] focus:outline-none focus:border-[#4C5856]"
                    >
                      <option value="1">1 Guest</option>
                      <option value="2">2 Guests</option>
                      <option value="4">4 Guests</option>
                      <option value="6">6 Guests</option>
                    </select>
                  </div>
                </div>
              )}

              {activeTab !== 'voucher' && (
                <div>
                  <label className="block text-[10px] uppercase tracking-[0.22em] text-[#5E6664] mb-1.5">
                    {activeTab === 'stay'
                      ? 'Preferred Suite'
                      : activeTab === 'spa'
                      ? 'Preferred Ritual'
                      : 'Dining Area'}
                  </label>
                  <select
                    value={selection}
                    onChange={(e) => setSelection(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-white border border-[#DAD7CE] text-[13px] text-[#252A29] focus:outline-none focus:border-[#4C5856]"
                  >
                    {activeTab === 'stay' &&
                      WEIR_ROOMS.map((r) => (
                        <option key={r.id} value={r.name}>
                          {r.name} — from {r.rate} / night
                        </option>
                      ))}
                    {activeTab === 'spa' &&
                      WEIR_SPA_RITUALS.map((s) => (
                        <option key={s.id} value={s.title}>
                          {s.title} — {s.price}
                        </option>
                      ))}
                    {activeTab === 'table' && (
                      <>
                        <option value="The Sunlit Conservatory">The Sunlit Conservatory</option>
                        <option value="The Drawing Room">The Drawing Room</option>
                        <option value="Riverside Terrace">Riverside Terrace</option>
                      </>
                    )}
                  </select>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] uppercase tracking-[0.22em] text-[#5E6664] mb-1.5">
                    Full Name
                  </label>
                  <input
                    type="text"
                    placeholder="Charlotte Sterling"
                    value={guestName}
                    onChange={(e) => setGuestName(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-white border border-[#DAD7CE] text-[13px] text-[#252A29] focus:outline-none focus:border-[#4C5856]"
                    required
                  />
                </div>
                <div>
                  <label className="block text-[10px] uppercase tracking-[0.22em] text-[#5E6664] mb-1.5">
                    Email Address
                  </label>
                  <input
                    type="email"
                    placeholder="charlotte@example.co.uk"
                    value={guestEmail}
                    onChange={(e) => setGuestEmail(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-white border border-[#DAD7CE] text-[13px] text-[#252A29] focus:outline-none focus:border-[#4C5856]"
                    required
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3.5 bg-[#4C5856] hover:bg-[#3A4442] text-white text-[11px] uppercase tracking-[0.28em] transition-colors cursor-pointer"
              >
                {activeTab === 'voucher'
                  ? `Request ${voucherAmount} Gift Voucher`
                  : 'Request Direct Reservation'}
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
/* Room Gallery Lightbox                                                      */
/* -------------------------------------------------------------------------- */
const RoomGalleryLightbox: React.FC<{
  room: WeirRoom | null;
  onClose: () => void;
}> = ({ room, onClose }) => {
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    setIdx(0);
  }, [room]);

  if (!room || typeof document === 'undefined') return null;

  const total = room.gallery.length;
  const active = room.gallery[idx] || room.gallery[0];

  return createPortal(
    <div
      className="fixed inset-0 z-[9999] bg-[#1D2221]/92 backdrop-blur-xs flex flex-col items-center justify-center p-4 sm:p-10"
      onClick={onClose}
    >
      <div
        className="w-full max-w-4xl relative"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between text-white mb-4">
          <div>
            <p className="text-[10px] uppercase tracking-[0.32em] text-white/60">
              {room.sideLabel}
            </p>
            <h4 className="font-cormorant text-2xl font-normal">{room.name}</h4>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close gallery"
            className="p-2 text-white/80 hover:text-white cursor-pointer"
          >
            <X size={22} strokeWidth={1.5} />
          </button>
        </div>

        <div className="relative aspect-[16/10] bg-[#2A3130] overflow-hidden">
          <img
            src={active.src}
            alt={active.caption}
            className="w-full h-full object-cover"
          />
          <button
            type="button"
            onClick={() => setIdx((p) => (p - 1 + total) % total)}
            aria-label="Previous image"
            className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/90 text-[#252A29] flex items-center justify-center hover:bg-white transition-colors cursor-pointer"
          >
            <ChevronLeft size={18} strokeWidth={1.6} />
          </button>
          <button
            type="button"
            onClick={() => setIdx((p) => (p + 1) % total)}
            aria-label="Next image"
            className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/90 text-[#252A29] flex items-center justify-center hover:bg-white transition-colors cursor-pointer"
          >
            <ChevronRight size={18} strokeWidth={1.6} />
          </button>
        </div>

        <div className="flex items-center justify-between mt-4 text-white/75 text-[12px]">
          <span className="font-light">{active.caption}</span>
          <span className="uppercase tracking-[0.26em] text-[10px]">
            {idx + 1} / {total}
          </span>
        </div>
      </div>
    </div>,
    document.body
  );
};

/* -------------------------------------------------------------------------- */
/* Shared Weir House Shell (Minimal White Top Bar + Left Slide-Out Drawer)    */
/* Zero Christmas Banner · Static on Mobile/Tablet · Clean Editorial Footer   */
/* -------------------------------------------------------------------------- */
const WeirShell: React.FC<{
  children: React.ReactNode;
  onOpenBooking: (mode: 'stay' | 'table' | 'spa' | 'voucher', preselect?: string) => void;
}> = ({ children, onOpenBooking }) => {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [scrolledDesktop, setScrolledDesktop] = useState(false);
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterJoined, setNewsletterJoined] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setDrawerOpen(false);
  }, [location.pathname]);

  // Only swap centered wordmark -> arch emblem on desktop scroll; keep mobile/tablet 100% static
  useEffect(() => {
    const onScroll = () => {
      if (window.innerWidth < 1024) {
        setScrolledDesktop(false);
        return;
      }
      setScrolledDesktop(window.scrollY > 140);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navLinks = [
    { label: 'Home', to: BASE },
    { label: 'Stay', to: `${BASE}/stay` },
    { label: 'Eat & Drink', to: `${BASE}/dining` },
    { label: 'The Spa', to: `${BASE}/spa` },
    { label: 'Explore', to: `${BASE}/explore` },
  ];

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.includes('@')) return;
    setNewsletterJoined(true);
    setNewsletterEmail('');
  };

  const fixedHeader =
    typeof document !== 'undefined'
      ? createPortal(
          <>
            {/* CRISP MINIMAL PURE-WHITE FIXED TOP BAR (NO PROMO BANNER) */}
            <header
              className="fixed top-0 left-0 right-0 z-[800] h-16 bg-white border-b border-[#ECEAE4]"
              style={{ transform: 'translate3d(0,0,0)' }}
            >
              <div className="h-full max-w-[1440px] mx-auto px-4 sm:px-8 flex items-center justify-between">
                {/* Left Hamburger Trigger */}
                <button
                  type="button"
                  onClick={() => setDrawerOpen(true)}
                  aria-label="Open navigation menu"
                  className="inline-flex items-center gap-3 py-2 pr-3 text-[#2F3635] hover:text-[#4C5856] transition-colors cursor-pointer"
                >
                  <span className="flex flex-col gap-[5px] w-6">
                    <span className="block h-[1.5px] w-full bg-current" />
                    <span className="block h-[1.5px] w-5 bg-current" />
                    <span className="block h-[1.5px] w-full bg-current" />
                  </span>
                  <span className="hidden sm:inline text-[10px] uppercase tracking-[0.28em] text-[#5B6260]">
                    Menu
                  </span>
                </button>

                {/* Center Brand Wordmark <-> Architectural Emblem on Desktop Scroll */}
                <Link
                  to={BASE}
                  className="absolute left-1/2 -translate-x-1/2 flex items-center justify-center text-[#2B3231] hover:opacity-80 transition-opacity"
                  aria-label="The Weir House Home"
                >
                  <span
                    className={`font-cormorant text-[17px] sm:text-[19px] uppercase tracking-[0.34em] font-medium whitespace-nowrap transition-opacity duration-300 ${
                      scrolledDesktop ? 'opacity-0 pointer-events-none' : 'opacity-100'
                    }`}
                  >
                    THE WEIR HOUSE
                  </span>
                  <span
                    className={`absolute inset-0 flex items-center justify-center transition-opacity duration-300 ${
                      scrolledDesktop ? 'opacity-100' : 'opacity-0 pointer-events-none'
                    }`}
                  >
                    <WeirArchEmblem className="w-7 h-7 text-[#4C5856]" />
                  </span>
                </Link>

                {/* Right Crisp Rectangular BOOK NOW CTA */}
                <button
                  type="button"
                  onClick={() => onOpenBooking('stay')}
                  className="px-4 sm:px-6 py-2.5 bg-[#4C5856] hover:bg-[#384240] text-white text-[10px] sm:text-[10.5px] uppercase tracking-[0.24em] transition-colors duration-300 cursor-pointer"
                >
                  Book Now
                </button>
              </div>
            </header>

            {/* LEFT SLIDE-OUT SLATE NAVIGATION DRAWER (MATCHING VIDEO) */}
            <div
              className={`fixed inset-0 z-[950] transition-opacity duration-300 ${
                drawerOpen
                  ? 'opacity-100 pointer-events-auto'
                  : 'opacity-0 pointer-events-none'
              }`}
            >
              <div
                className="absolute inset-0 bg-[#1E2423]/40 backdrop-blur-[2px]"
                onClick={() => setDrawerOpen(false)}
              />
              <aside
                aria-label="Primary hotel navigation"
                className={`absolute top-0 left-0 bottom-0 w-[290px] sm:w-[340px] bg-[#4C5856] text-white shadow-2xl flex flex-col justify-between p-8 sm:p-10 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  drawerOpen ? 'translate-x-0' : '-translate-x-full'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between pb-8 border-b border-white/15">
                    <span className="font-cormorant text-[16px] uppercase tracking-[0.32em] text-white/90">
                      THE WEIR HOUSE
                    </span>
                    <button
                      type="button"
                      onClick={() => setDrawerOpen(false)}
                      aria-label="Close navigation menu"
                      className="p-1.5 text-white/80 hover:text-white transition-colors cursor-pointer"
                    >
                      <X size={20} strokeWidth={1.4} />
                    </button>
                  </div>

                  <nav className="mt-10 flex flex-col space-y-5">
                    {navLinks.map((item) => {
                      const active = location.pathname === item.to;
                      return (
                        <Link
                          key={item.to}
                          to={item.to}
                          onClick={() => setDrawerOpen(false)}
                          className={`text-[13px] uppercase tracking-[0.3em] py-1.5 transition-colors flex items-center justify-between ${
                            active
                              ? 'text-white font-medium'
                              : 'text-white/75 hover:text-white font-light'
                          }`}
                        >
                          <span>{item.label}</span>
                          {active && <span className="w-5 h-px bg-white/70" />}
                        </Link>
                      );
                    })}

                    <div className="pt-4 border-t border-white/15 space-y-4">
                      <button
                        type="button"
                        onClick={() => {
                          setDrawerOpen(false);
                          onOpenBooking('voucher');
                        }}
                        className="block w-full text-left text-[12px] uppercase tracking-[0.28em] text-white/75 hover:text-white py-1 cursor-pointer"
                      >
                        Gift Vouchers
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setDrawerOpen(false);
                          onOpenBooking('stay');
                        }}
                        className="w-full py-3.5 border border-white/60 hover:bg-white hover:text-[#3A4442] text-white text-[10.5px] uppercase tracking-[0.28em] transition-colors cursor-pointer"
                      >
                        Book a Stay
                      </button>
                    </div>
                  </nav>
                </div>

                <div className="pt-8 border-t border-white/15 text-white/70 text-[12px] font-light space-y-1.5">
                  <p className="uppercase tracking-[0.24em] text-[10px] text-white/50 mb-2">
                    Bibury · Cotswolds
                  </p>
                  <p>Mill Lane, Bibury, GL7 5NW</p>
                  <p>01285 740 218</p>
                  <p>stay@theweirhouse.co.uk</p>
                </div>
              </aside>
            </div>
          </>,
          document.body
        )
      : null;

  return (
    <div className="min-h-screen bg-[#F7F6F2] text-[#252A29] pt-16 selection:bg-[#4C5856] selection:text-white">
      {fixedHeader}

      <main>{children}</main>

      {/* SPLIT PRE-FOOTER BAND: NEWSLETTER & GIFT VOUCHERS */}
      <section className="bg-[#E8E6DF] border-t border-[#DCD9D0]">
        <div className="max-w-[1220px] mx-auto grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-[#D2CFC6]">
          {/* Newsletter */}
          <div className="px-6 sm:px-12 py-14 sm:py-20 text-center flex flex-col items-center justify-center">
            <p className="text-[10.5px] uppercase tracking-[0.34em] text-[#4C5856] mb-3">
              Newsletter
            </p>
            <p className="text-[14px] text-[#5B6260] font-light max-w-xs leading-relaxed mb-6">
              Seasonal kitchen menus, private thermal evenings, and quiet countryside retreats.
            </p>
            {newsletterJoined ? (
              <p className="text-[11px] uppercase tracking-[0.26em] text-[#3B4543] py-3">
                Thank you — you are on our guest list.
              </p>
            ) : (
              <form
                onSubmit={handleNewsletterSubmit}
                className="w-full max-w-sm flex flex-col sm:flex-row gap-2.5"
              >
                <input
                  type="email"
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  placeholder="Your email address"
                  required
                  className="flex-1 px-4 py-2.5 bg-white/90 border border-[#D4D1C8] text-[13px] text-[#252A29] focus:outline-none focus:border-[#4C5856]"
                />
                <button
                  type="submit"
                  className="px-6 py-2.5 bg-[#4C5856] hover:bg-[#3A4442] text-white text-[10px] uppercase tracking-[0.26em] transition-colors cursor-pointer shrink-0"
                >
                  Sign Up
                </button>
              </form>
            )}
          </div>

          {/* Gift Vouchers */}
          <div className="px-6 sm:px-12 py-14 sm:py-20 text-center flex flex-col items-center justify-center">
            <p className="text-[10.5px] uppercase tracking-[0.34em] text-[#4C5856] mb-3">
              Gift Vouchers
            </p>
            <p className="text-[14px] text-[#5B6260] font-light max-w-xs leading-relaxed mb-6">
              Give an overnight river stay, thermal spa morning, or Sunday lunch by the millstream.
            </p>
            <button
              type="button"
              onClick={() => onOpenBooking('voucher')}
              className="px-7 py-2.5 border border-[#4C5856]/60 text-[#343D3C] hover:bg-[#4C5856] hover:text-white text-[10px] uppercase tracking-[0.26em] transition-colors cursor-pointer"
            >
              Read More
            </button>
          </div>
        </div>
      </section>

      {/* QUIET SLATE ARCHITECTURAL FOOTER */}
      <footer className="bg-[#3E4947] text-white/80 py-16 sm:py-20 px-6 sm:px-12">
        <div className="max-w-[1220px] mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-14 border-b border-white/15">
            <div className="md:col-span-5 space-y-4">
              <div className="flex items-center gap-3 text-white">
                <WeirArchEmblem className="w-7 h-7" />
                <span className="font-cormorant text-xl uppercase tracking-[0.32em]">
                  THE WEIR HOUSE
                </span>
              </div>
              <p className="text-[13.5px] text-white/65 font-light leading-relaxed max-w-sm">
                Eighteen limestone bedrooms, an indoor-outdoor thermal bathhouse, and a seasonal
                British dining room beside the River Coln in Bibury.
              </p>
            </div>

            <div className="md:col-span-3 space-y-2.5">
              <p className="text-[10px] uppercase tracking-[0.32em] text-white/50 mb-4">
                Discover
              </p>
              {navLinks.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  className="block text-[12px] uppercase tracking-[0.22em] text-white/75 hover:text-white transition-colors"
                >
                  {item.label}
                </Link>
              ))}
            </div>

            <div className="md:col-span-4 space-y-3 text-[13px] font-light">
              <p className="text-[10px] uppercase tracking-[0.32em] text-white/50 mb-4">
                Contact & Location
              </p>
              <p className="flex items-start gap-2.5">
                <MapPin size={15} className="mt-0.5 shrink-0 text-white/50" />
                <span>Mill Lane, Bibury, Gloucestershire, GL7 5NW</span>
              </p>
              <p className="flex items-center gap-2.5">
                <Phone size={15} className="shrink-0 text-white/50" />
                <span>01285 740 218</span>
              </p>
              <p className="flex items-center gap-2.5">
                <Mail size={15} className="shrink-0 text-white/50" />
                <span>stay@theweirhouse.co.uk</span>
              </p>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[10.5px] uppercase tracking-[0.24em] text-white/45">
            <span>© {new Date().getFullYear()} The Weir House, Bibury</span>
            <span>Boutique Hotel · Thermal Bathhouse · Dining Room</span>
          </div>
        </div>
      </footer>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* PAGE 1: HOME                                                               */
/* -------------------------------------------------------------------------- */
export const WeirHome: React.FC = () => {
  const [slideIndex, setSlideIndex] = useState(0);
  const [booking, setBooking] = useState<{
    open: boolean;
    mode: 'stay' | 'table' | 'spa' | 'voucher';
    preselect?: string;
  }>({ open: false, mode: 'stay' });

  const exploreBgRef = useRef<HTMLImageElement>(null);
  const exploreSectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % WEIR_HERO_SLIDES.length);
    }, 5200);
    return () => window.clearInterval(timer);
  }, []);

  useLayoutEffect(() => {
    const section = exploreSectionRef.current;
    const bg = exploreBgRef.current;
    if (!section || !bg) return;
    if (typeof window === 'undefined' || window.innerWidth < 1024) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        bg,
        { yPercent: -8, scale: 1.12 },
        {
          yPercent: 8,
          scale: 1.04,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.9,
          },
        }
      );
    }, section);
    return () => ctx.revert();
  }, []);

  const openBooking = (
    mode: 'stay' | 'table' | 'spa' | 'voucher',
    preselect?: string
  ) => setBooking({ open: true, mode, preselect });

  return (
    <WeirShell onOpenBooking={openBooking}>
      {/* FULL-BLEED PHOTOGRAPHIC HERO CAROUSEL (CLEAN, LUMINOUS, UNCLUTTERED) */}
      <section className="relative w-full h-[78vh] sm:h-[84vh] lg:h-[calc(100vh-4rem)] min-h-[520px] max-h-[940px] overflow-hidden bg-[#2B3231]">
        {WEIR_HERO_SLIDES.map((slide, idx) => (
          <div
            key={slide.image}
            className={`absolute inset-0 transition-opacity duration-[1400ms] ease-out ${
              idx === slideIndex ? 'opacity-100 z-10' : 'opacity-0 z-0'
            }`}
          >
            <img
              src={slide.image}
              alt={slide.alt}
              loading={idx === 0 ? 'eager' : 'lazy'}
              decoding="async"
              className={`w-full h-full object-cover object-center transition-transform duration-[6000ms] ease-out ${
                idx === slideIndex ? 'scale-[1.03]' : 'scale-100'
              }`}
            />
          </div>
        ))}

        {/* Very subtle bottom vignette solely for pagination dot legibility */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black/30 to-transparent z-20" />

        {/* Subtle Minimalist Pagination Dots */}
        <div className="absolute bottom-7 inset-x-0 z-30 flex items-center justify-center gap-3">
          {WEIR_HERO_SLIDES.map((slide, idx) => (
            <button
              key={slide.caption}
              type="button"
              onClick={() => setSlideIndex(idx)}
              aria-label={`View ${slide.caption}`}
              className={`h-2 transition-all duration-500 cursor-pointer ${
                idx === slideIndex
                  ? 'w-7 bg-white'
                  : 'w-2 bg-white/55 hover:bg-white/85'
              }`}
            />
          ))}
        </div>
      </section>

      {/* SLATE-STONE EDITORIAL WELCOME BAND */}
      <section className="bg-[#4C5856] text-white py-20 sm:py-28 px-6 sm:px-10 text-center">
        <div className="max-w-2xl mx-auto">
          <p className="text-[10.5px] uppercase tracking-[0.38em] text-white/65 mb-6">
            Bibury · Gloucestershire
          </p>
          <h1 className="font-cormorant text-[clamp(2rem,3.6vw,3.1rem)] font-normal leading-[1.2] tracking-[0.01em] mb-7">
            A quiet riverside sanctuary of pale limestone, warm mineral water, and unhurried dining.
          </h1>
          <p className="text-[14.5px] sm:text-[15.5px] text-white/82 font-light leading-[1.9] mb-11">
            Set beside the gentle spill of the Coln millstream, The Weir House brings together
            eighteen sunlit bedrooms, a limestone thermal bathhouse, and a conservatory kitchen
            rooted in the surrounding Cotswold valley.
          </p>
          <div className="flex justify-center text-white/85">
            <WeirArchEmblem className="w-11 h-11" />
          </div>
        </div>
      </section>

      {/* 1. STAY — OFFSET PHOTO LEFT + VERTICAL SIDE TITLE */}
      <EditorialOffsetBlock
        sideTitle="STAY"
        eyebrow="Eighteen Limestone Rooms & Suites"
        heading="Waking to mist rising over the weir."
        body="Each bedroom has been restored in pale Cotswold stone, hand-oiled English oak, and washed Belgian linen. Tall steel-framed windows open onto the sound of the river, while deep freestanding soaking tubs invite long, unhurried evenings."
        secondaryBody="All overnight stays include morning access to our indoor-outdoor thermal hydrotherapy pool and a freshly cooked Cotswold breakfast in the Conservatory."
        image={WEIR_IMAGES.suiteHero}
        imageAlt="River-facing luxury hotel suite at The Weir House"
        imageSide="left"
        ctaLabel="Read More"
        ctaTo={`${BASE}/stay`}
      />

      {/* 2. THE SPA — OFFSET PHOTO RIGHT + VERTICAL SIDE TITLE */}
      <div className="bg-[#F2F0EA]">
        <EditorialOffsetBlock
          sideTitle="THE SPA"
          eyebrow="Thermal Pavilion & Botanical Rituals"
          heading="Warm mineral water overlooking wildflower meadows."
          body="Tucked inside our restored riverside barn, the thermal bathhouse centres around a calm slate-lined hydrotherapy pool opening directly onto the water meadows. Move slowly between the cedarwood sauna, aromatic steam chamber, and candlelit treatment rooms."
          image={WEIR_IMAGES.thermalPool}
          imageAlt="Minimalist limestone indoor-outdoor thermal pool at The Weir House"
          imageSide="right"
          ctaLabel="Explore The Spa"
          ctaTo={`${BASE}/spa`}
        />
      </div>

      {/* 3. EAT — OFFSET PHOTO LEFT + VERTICAL SIDE TITLE */}
      <EditorialOffsetBlock
        sideTitle="EAT"
        eyebrow="The Conservatory Kitchen"
        heading="Honest British cooking shaped by the valley."
        body="From morning sourdough and orchard preserves to line-caught fish and hearth-roasted Cotswold lamb at dusk, our kitchen writes its menus around small growers, chalk-stream fishermen, and estates within twenty miles of our bridge."
        image={WEIR_IMAGES.diningPlate}
        imageAlt="Pan-roasted sea bream with charred baby leeks at The Weir House restaurant"
        imageSide="left"
        ctaLabel="View Menus"
        ctaTo={`${BASE}/dining`}
      />

      {/* 4. DRINK — OFFSET PHOTO RIGHT + VERTICAL SIDE TITLE */}
      <div className="bg-[#F2F0EA]">
        <EditorialOffsetBlock
          sideTitle="DRINK"
          eyebrow="Drawing Room & River Terrace"
          heading="Cold martinis on honed stone, fireside pours after dark."
          body="Settle into a pale linen armchair overlooking the river terrace for a house Vesper, small-batch Cotswold botanicals, or a glass of English sparkling wine from our chalk-soil cellar. Walk-in guests are always welcome alongside residents."
        image={WEIR_IMAGES.barCocktails}
        imageAlt="Botanical martini and amber negroni on honed travertine table overlooking the river terrace"
        imageSide="right"
        ctaLabel="Cellar & Bar"
        ctaTo={`${BASE}/dining`}
      />
      </div>

      {/* EDITORIAL ACCOLADES SLATE STRIP */}
      <section className="bg-[#4C5856] text-white py-16 sm:py-20 px-6 sm:px-12">
        <div className="max-w-[1160px] mx-auto grid grid-cols-2 lg:grid-cols-4 gap-10 text-center items-center">
          {[
            { top: 'MICHELIN GUIDE', sub: 'One Key Distinction' },
            { top: 'THE GOOD HOTEL GUIDE', sub: 'Editor’s Choice · Spa' },
            { top: 'TWO AA ROSETTES', sub: 'Culinary Excellence' },
            { top: 'CONDÉ NAST JOHANSENS', sub: 'Best Riverside Retreat' },
          ].map((award) => (
            <div key={award.top} className="space-y-2 py-2">
              <Sparkles size={16} strokeWidth={1.3} className="mx-auto text-white/60 mb-3" />
              <p className="text-[10.5px] sm:text-[11px] uppercase tracking-[0.28em] text-white">
                {award.top}
              </p>
              <p className="font-cormorant italic text-[17px] text-white/75">
                {award.sub}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* FULL-BLEED PARALLAX EXPLORE BAND WITH FROSTED SLATE CARD & VERTICAL SIDE TITLE */}
      <section
        ref={exploreSectionRef}
        className="relative w-full py-24 sm:py-36 px-6 sm:px-12 overflow-hidden bg-[#2A3230]"
      >
        <img
          ref={exploreBgRef}
          src={WEIR_IMAGES.riverGrounds}
          alt="Arched Cotswold limestone footbridge over the calm millstream at golden hour"
          loading="lazy"
          decoding="async"
          className="absolute inset-0 w-full h-full object-cover object-center will-change-transform"
        />
        <div className="absolute inset-0 bg-[#1F2625]/25" />

        <div className="relative z-10 max-w-[1180px] mx-auto flex justify-end">
          <div className="w-full max-w-lg bg-[#424D4B]/82 backdrop-blur-md text-white p-8 sm:p-12 border border-white/15">
            <div className="flex items-start gap-6">
              <div className="shrink-0 flex flex-col items-center pt-1 select-none">
                <span
                  className="text-[10px] uppercase tracking-[0.38em] text-white/80 whitespace-nowrap"
                  style={{
                    writingMode: 'vertical-rl',
                    transform: 'rotate(180deg)',
                  }}
                >
                  EXPLORE
                </span>
                <span className="mt-4 w-px h-14 bg-white/35 block" />
              </div>

              <div>
                <h2 className="font-cormorant text-3xl sm:text-4xl font-normal leading-[1.15] mb-5">
                  Across the stone bridge & into the valley.
                </h2>
                <p className="text-[14.5px] text-white/85 font-light leading-[1.85] mb-8">
                  Morning walks begin directly at the foot of our meadow, winding along crystal
                  chalk streams, honey-stone weavers’ lanes, and ancient woodland trails across the
                  heart of Gloucestershire.
                </p>
                <Link
                  to={`${BASE}/explore`}
                  className="group inline-flex items-center gap-4 px-6 py-3 border border-white/60 hover:bg-white hover:text-[#353F3D] text-white text-[10.5px] uppercase tracking-[0.26em] transition-colors duration-300"
                >
                  <span>Read More</span>
                  <ArrowRight
                    size={13}
                    strokeWidth={1.6}
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* QUIET EDITORIAL PRESS QUOTE */}
      <section className="bg-[#F7F6F2] py-20 sm:py-28 px-6 sm:px-10 text-center">
        <div className="max-w-3xl mx-auto">
          <p className="font-cormorant italic text-[clamp(1.55rem,2.8vw,2.35rem)] text-[#2E3534] leading-[1.45] mb-7">
            “An unhurried sanctuary of pale stone, warm water, and quietly assured cooking — the
            sort of riverside house you never quite wish to leave.”
          </p>
          <p className="text-[10.5px] uppercase tracking-[0.34em] text-[#6B7370]">
            The Sunday Times · Travel Review
          </p>
        </div>
      </section>

      <WeirBookingModal
        open={booking.open}
        mode={booking.mode}
        preselect={booking.preselect}
        onClose={() => setBooking((b) => ({ ...b, open: false }))}
      />
    </WeirShell>
  );
};

/* -------------------------------------------------------------------------- */
/* PAGE 2: STAY (Rooms, Gallery Lightbox & Useful Information Accordion)      */
/* -------------------------------------------------------------------------- */
export const WeirStay: React.FC = () => {
  const [galleryRoom, setGalleryRoom] = useState<WeirRoom | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [booking, setBooking] = useState<{
    open: boolean;
    mode: 'stay' | 'table' | 'spa' | 'voucher';
    preselect?: string;
  }>({ open: false, mode: 'stay' });

  const openBooking = (
    mode: 'stay' | 'table' | 'spa' | 'voucher',
    preselect?: string
  ) => setBooking({ open: true, mode, preselect });

  return (
    <WeirShell onOpenBooking={openBooking}>
      {/* Subpage Slate Editorial Header */}
      <section className="bg-[#4C5856] text-white py-20 sm:py-28 px-6 sm:px-10 text-center">
        <div className="max-w-2xl mx-auto">
          <p className="text-[10.5px] uppercase tracking-[0.38em] text-white/65 mb-4">
            Stay at The Weir House
          </p>
          <h1 className="font-cormorant text-[clamp(2.2rem,4vw,3.4rem)] font-normal leading-[1.15] mb-6">
            Eighteen quiet bedrooms above the water.
          </h1>
          <p className="text-[14.5px] text-white/80 font-light leading-[1.85]">
            Restored limestone walls, Belgian linen, bespoke oak cabinetry, and complimentary access
            to our thermal hydrotherapy pavilion with every direct reservation.
          </p>
        </div>
      </section>

      {/* Alternating Offset Room Showcase */}
      {WEIR_ROOMS.map((room, idx) => (
        <div key={room.id} className={idx % 2 === 1 ? 'bg-[#F2F0EA]' : 'bg-[#F7F6F2]'}>
          <EditorialOffsetBlock
            sideTitle={room.sideLabel}
            heading={room.name}
            metaLine={`From ${room.rate} per night · ${room.size} · Breakfast & Thermal Spa Included`}
            body={room.summary}
            secondaryBody={room.details.join(' · ')}
            image={room.image}
            imageAlt={room.name}
            imageSide={idx % 2 === 0 ? 'left' : 'right'}
            ctaLabel="Book This Room"
            onCtaClick={() => openBooking('stay', room.name)}
            secondaryCtaLabel="View Gallery"
            onSecondaryCtaClick={() => setGalleryRoom(room)}
          />
        </div>
      ))}

      {/* TWO-COLUMN USEFUL INFORMATION ACCORDION (MATCHING VIDEO) */}
      <section className="bg-[#4C5856] text-white py-20 sm:py-28 px-6 sm:px-12">
        <div className="max-w-[1140px] mx-auto">
          <div className="text-center mb-14">
            <p className="text-[10.5px] uppercase tracking-[0.36em] text-white/65 mb-3">
              Before You Arrive
            </p>
            <h2 className="font-cormorant text-3xl sm:text-4xl font-normal">
              Useful Information
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-14 gap-y-2">
            {WEIR_USEFUL_INFO.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.q} className="border-b border-white/20">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full py-5 flex items-center justify-between gap-4 text-left cursor-pointer"
                  >
                    <span className="text-[13px] uppercase tracking-[0.2em] text-white/90">
                      {item.q}
                    </span>
                    <ChevronDown
                      size={16}
                      strokeWidth={1.5}
                      className={`shrink-0 text-white/70 transition-transform duration-300 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <p className="pb-6 text-[14px] text-white/75 font-light leading-[1.8]">
                      {item.a}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <RoomGalleryLightbox room={galleryRoom} onClose={() => setGalleryRoom(null)} />
      <WeirBookingModal
        open={booking.open}
        mode={booking.mode}
        preselect={booking.preselect}
        onClose={() => setBooking((b) => ({ ...b, open: false }))}
      />
    </WeirShell>
  );
};

/* -------------------------------------------------------------------------- */
/* PAGE 3: EAT & DRINK (Interactive Menus + Serving Times Vertical Label)     */
/* -------------------------------------------------------------------------- */
export const WeirDining: React.FC = () => {
  const [activeMenuId, setActiveMenuId] = useState(WEIR_MENUS[1].id);
  const [booking, setBooking] = useState<{
    open: boolean;
    mode: 'stay' | 'table' | 'spa' | 'voucher';
    preselect?: string;
  }>({ open: false, mode: 'table' });

  const activeMenu = WEIR_MENUS.find((m) => m.id === activeMenuId) || WEIR_MENUS[0];

  const openBooking = (
    mode: 'stay' | 'table' | 'spa' | 'voucher',
    preselect?: string
  ) => setBooking({ open: true, mode, preselect });

  return (
    <WeirShell onOpenBooking={openBooking}>
      {/* Slate Header + Menu Selector Buttons (Clean Architectural Grid) */}
      <section className="bg-[#4C5856] text-white py-20 sm:py-28 px-6 sm:px-10 text-center">
        <div className="max-w-3xl mx-auto">
          <p className="text-[10.5px] uppercase tracking-[0.38em] text-white/65 mb-4">
            Eat & Drink
          </p>
          <h1 className="font-cormorant text-[clamp(2.2rem,4vw,3.4rem)] font-normal leading-[1.15] mb-6">
            The Conservatory & Drawing Room.
          </h1>
          <p className="text-[14.5px] text-white/80 font-light leading-[1.85] max-w-xl mx-auto mb-12">
            Seasonal British cooking guided by our valley growers, chalk-stream waters, and
            sunlit limestone dining room overlooking the river.
          </p>

          {/* Clean Rectangular Menu Switcher */}
          <div className="flex flex-wrap items-center justify-center gap-3 mb-8">
            {WEIR_MENUS.map((menu) => (
              <button
                key={menu.id}
                type="button"
                onClick={() => setActiveMenuId(menu.id)}
                className={`px-6 py-3 text-[10.5px] uppercase tracking-[0.26em] border transition-colors cursor-pointer ${
                  activeMenuId === menu.id
                    ? 'bg-white text-[#353F3D] border-white font-medium'
                    : 'border-white/45 text-white hover:bg-white/10'
                }`}
              >
                {menu.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => openBooking('table')}
            className="inline-flex items-center gap-3 px-7 py-3 bg-[#2E3735] hover:bg-[#222928] text-white text-[10.5px] uppercase tracking-[0.28em] transition-colors cursor-pointer"
          >
            <Calendar size={14} strokeWidth={1.5} />
            <span>Book a Table</span>
          </button>
        </div>
      </section>

      {/* Active Menu Sheet */}
      <section className="py-16 sm:py-24 px-6 sm:px-10 bg-[#F7F6F2]">
        <div className="max-w-4xl mx-auto bg-white border border-[#E4E1D9] p-8 sm:p-14">
          <div className="text-center pb-10 mb-10 border-b border-[#E7E4DC]">
            <h2 className="font-cormorant text-3xl sm:text-4xl font-normal text-[#252A29] mb-2">
              {activeMenu.label}
            </h2>
            <p className="text-[11px] uppercase tracking-[0.28em] text-[#6E7673]">
              {activeMenu.subtitle}
            </p>
          </div>

          <div className="space-y-12">
            {activeMenu.sections.map((section) => (
              <div key={section.category}>
                <h3 className="text-[10.5px] uppercase tracking-[0.34em] text-[#4C5856] pb-3 mb-6 border-b border-[#ECEAE3]">
                  {section.category}
                </h3>
                <div className="space-y-6">
                  {section.items.map((item) => (
                    <div
                      key={item.name}
                      className="flex items-baseline justify-between gap-6"
                    >
                      <div>
                        <p className="font-cormorant text-[21px] text-[#252A29] leading-snug">
                          {item.name}
                        </p>
                        <p className="text-[13.5px] text-[#6A716E] font-light mt-1">
                          {item.description}
                        </p>
                      </div>
                      <span className="text-[13.5px] tracking-[0.12em] text-[#4C5856] shrink-0">
                        {item.price}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SERVING TIMES WITH VERTICAL SIDE TITLE & OFFSET PHOTO */}
      <div className="bg-[#F2F0EA]">
        <EditorialOffsetBlock
          sideTitle="SERVING TIMES"
          eyebrow="Seven Days a Week"
          heading="From early coffee on the terrace to lingering Sunday lunches."
          body="Breakfast is served daily from 7:30am to 10:30am for residents and non-residents alike. Lunch is served from 12:00pm to 2:45pm, and evening dining from 6:00pm to 9:30pm."
          secondaryBody="On Sundays we serve our wood-hearth roast continuously from 12:00pm until 4:30pm. The Drawing Room bar remains open daily until 11:00pm."
          image={WEIR_IMAGES.diningPlate}
          imageAlt="Sunlit conservatory dining table at The Weir House"
          imageSide="right"
          ctaLabel="Reserve a Table"
          onCtaClick={() => openBooking('table')}
        />
      </div>

      {/* BAR & TERRACE BLOCK */}
      <EditorialOffsetBlock
        sideTitle="THE BAR"
        eyebrow="Drawing Room & Cellar"
        heading="Botanical aperitifs & English sparkling wine."
        body="No reservation is needed for drinks in the Drawing Room or out on the limestone terrace. Join us after a valley walk for small-batch gins, cellar pours, and bar snacks."
        image={WEIR_IMAGES.barCocktails}
        imageAlt="Cocktails overlooking the river terrace at The Weir House"
        imageSide="left"
      />

      <WeirBookingModal
        open={booking.open}
        mode={booking.mode}
        preselect={booking.preselect}
        onClose={() => setBooking((b) => ({ ...b, open: false }))}
      />
    </WeirShell>
  );
};

/* -------------------------------------------------------------------------- */
/* PAGE 4: THE SPA                                                            */
/* -------------------------------------------------------------------------- */
export const WeirSpa: React.FC = () => {
  const [booking, setBooking] = useState<{
    open: boolean;
    mode: 'stay' | 'table' | 'spa' | 'voucher';
    preselect?: string;
  }>({ open: false, mode: 'spa' });

  const openBooking = (
    mode: 'stay' | 'table' | 'spa' | 'voucher',
    preselect?: string
  ) => setBooking({ open: true, mode, preselect });

  return (
    <WeirShell onOpenBooking={openBooking}>
      <section className="bg-[#4C5856] text-white py-20 sm:py-28 px-6 sm:px-10 text-center">
        <div className="max-w-2xl mx-auto">
          <p className="text-[10.5px] uppercase tracking-[0.38em] text-white/65 mb-4">
            Thermal Bathhouse
          </p>
          <h1 className="font-cormorant text-[clamp(2.2rem,4vw,3.4rem)] font-normal leading-[1.15] mb-6">
            Still water, warm stone & unhurried restoration.
          </h1>
          <p className="text-[14.5px] text-white/80 font-light leading-[1.85]">
            A quiet, adults-only limestone sanctuary overlooking the river meadows — limited to
            twenty guests at any one time to preserve absolute calm.
          </p>
        </div>
      </section>

      <EditorialOffsetBlock
        sideTitle="HYDROTHERAPY"
        eyebrow="36°C Slate Thermal Pool"
        heading="Indoor stillness meeting the open meadow."
        body="Heated gently year-round using natural ground-source energy, our slate-lined thermal pool looks directly through tall iron-framed glass onto the River Coln. Rest beside the water on oak daybeds with herbal infusions gathered from our kitchen garden."
        image={WEIR_IMAGES.thermalPool}
        imageAlt="Thermal hydrotherapy pool overlooking misty meadows"
        imageSide="left"
        ctaLabel="Book a Spa Pass"
        onCtaClick={() => openBooking('spa', WEIR_SPA_RITUALS[2].title)}
      />

      {/* RITUALS LEDGER */}
      <section className="bg-[#F2F0EA] py-20 sm:py-28 px-6 sm:px-10">
        <div className="max-w-[1040px] mx-auto">
          <div className="text-center mb-14">
            <p className="text-[10.5px] uppercase tracking-[0.36em] text-[#4C5856] mb-3">
              Treatment Menu
            </p>
            <h2 className="font-cormorant text-3xl sm:text-4xl font-normal text-[#252A29]">
              Botanical Rituals & Thermal Days
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {WEIR_SPA_RITUALS.map((ritual) => (
              <div
                key={ritual.id}
                className="bg-white border border-[#E3E0D7] p-8 sm:p-10 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between text-[10.5px] uppercase tracking-[0.28em] text-[#5D6664] mb-4">
                    <span>{ritual.duration}</span>
                    <span className="text-[#252A29] font-medium">{ritual.price}</span>
                  </div>
                  <h3 className="font-cormorant text-2xl text-[#252A29] mb-3">
                    {ritual.title}
                  </h3>
                  <p className="text-[14px] text-[#636B68] font-light leading-[1.8] mb-7">
                    {ritual.description}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => openBooking('spa', ritual.title)}
                  className="self-start text-[10.5px] uppercase tracking-[0.26em] text-[#4C5856] border-b border-[#4C5856]/50 pb-1 hover:border-[#4C5856] hover:text-[#252A29] transition-colors cursor-pointer"
                >
                  Reserve Ritual →
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      <EditorialOffsetBlock
        sideTitle="SANCTUARY"
        eyebrow="Private Soaking Suites"
        heading="Extend the calm into the evening."
        body="Pair a late-afternoon botanical treatment with dinner in the Conservatory and an overnight stay in The Arch Bath Suite."
        image={WEIR_IMAGES.bathSpa}
        imageAlt="Arched limestone bath sanctuary at The Weir House"
        imageSide="right"
        ctaLabel="View Suites"
        ctaTo={`${BASE}/stay`}
      />

      <WeirBookingModal
        open={booking.open}
        mode={booking.mode}
        preselect={booking.preselect}
        onClose={() => setBooking((b) => ({ ...b, open: false }))}
      />
    </WeirShell>
  );
};

/* -------------------------------------------------------------------------- */
/* PAGE 5: EXPLORE                                                            */
/* -------------------------------------------------------------------------- */
export const WeirExplore: React.FC = () => {
  const [booking, setBooking] = useState<{
    open: boolean;
    mode: 'stay' | 'table' | 'spa' | 'voucher';
    preselect?: string;
  }>({ open: false, mode: 'stay' });

  const openBooking = (
    mode: 'stay' | 'table' | 'spa' | 'voucher',
    preselect?: string
  ) => setBooking({ open: true, mode, preselect });

  return (
    <WeirShell onOpenBooking={openBooking}>
      <section className="bg-[#4C5856] text-white py-20 sm:py-28 px-6 sm:px-10 text-center">
        <div className="max-w-2xl mx-auto">
          <p className="text-[10.5px] uppercase tracking-[0.38em] text-white/65 mb-4">
            Bibury & The Coln Valley
          </p>
          <h1 className="font-cormorant text-[clamp(2.2rem,4vw,3.4rem)] font-normal leading-[1.15] mb-6">
            Unhurried corners of Gloucestershire.
          </h1>
          <p className="text-[14.5px] text-white/80 font-light leading-[1.85]">
            Complimentary walking maps, handmade Barbour wellingtons, and picnic hampers are
            prepared daily at reception for exploring the valley on foot.
          </p>
        </div>
      </section>

      {WEIR_EXPLORE_PLACES.map((place, idx) => (
        <div key={place.title} className={idx % 2 === 1 ? 'bg-[#F2F0EA]' : 'bg-[#F7F6F2]'}>
          <EditorialOffsetBlock
            sideTitle={place.sideLabel}
            eyebrow={place.distance}
            heading={place.title}
            body={place.description}
            image={place.image}
            imageAlt={place.title}
            imageSide={idx % 2 === 0 ? 'left' : 'right'}
            ctaLabel={idx === 0 ? 'Plan Your Stay' : undefined}
            onCtaClick={idx === 0 ? () => openBooking('stay') : undefined}
          />
        </div>
      ))}

      <WeirBookingModal
        open={booking.open}
        mode={booking.mode}
        preselect={booking.preselect}
        onClose={() => setBooking((b) => ({ ...b, open: false }))}
      />
    </WeirShell>
  );
};

export default WeirHome;
