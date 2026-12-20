import React, { useEffect, useRef, useState, useCallback } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play, ShieldCheck } from 'lucide-react';

interface PartnerBrand {
  id: string;
  name: string;
  category: string;
  highlight: string;
  renderLogo: () => React.ReactNode;
}

const PARTNER_BRANDS: PartnerBrand[] = [
  {
    id: 'hettich',
    name: 'Hettich',
    category: 'German Hardware & Fittings',
    highlight: 'Precision soft-close channels, hinges & wardrobe mechanisms',
    renderLogo: () => (
      <svg viewBox="0 0 140 60" className="w-28 h-12 select-none" aria-label="Hettich">
        <rect x="26" y="14" width="6" height="32" fill="#111827" />
        <rect x="37" y="14" width="6" height="32" fill="#111827" />
        <text
          x="52"
          y="37"
          fill="#111827"
          fontFamily="Plus Jakarta Sans, Arial, sans-serif"
          fontWeight="800"
          fontSize="19"
          letterSpacing="-0.5"
        >
          Hettich
        </text>
      </svg>
    ),
  },
  {
    id: 'fevicol',
    name: 'Fevicol (Pidilite)',
    category: 'Architectural Adhesives',
    highlight: 'Waterproof & heat-resistant wood bonding for lasting durability',
    renderLogo: () => (
      <svg viewBox="0 0 140 70" className="w-28 h-14 select-none" aria-label="Fevicol">
        {/* Rising orange sun */}
        <path d="M44 36 A26 22 0 0 1 96 36 Z" fill="#F59E0B" />
        {/* Left Elephant */}
        <path
          d="M42 36 C42 26, 52 22, 60 25 L65 29 C67 31, 66 35, 62 35 L58 32 L58 36 Z"
          fill="#1D3C8B"
        />
        <circle cx="58" cy="27" r="1.2" fill="#FFFFFF" />
        {/* Right Elephant */}
        <path
          d="M98 36 C98 26, 88 22, 80 25 L75 29 C73 31, 74 35, 78 35 L82 32 L82 36 Z"
          fill="#1D3C8B"
        />
        <circle cx="82" cy="27" r="1.2" fill="#FFFFFF" />
        {/* Wordmark */}
        <text
          x="70"
          y="53"
          textAnchor="middle"
          fill="#1D3C8B"
          fontFamily="Plus Jakarta Sans, Arial, sans-serif"
          fontWeight="900"
          fontSize="19"
          letterSpacing="0.5"
        >
          FEVICOL
        </text>
      </svg>
    ),
  },
  {
    id: 'saint-gobain',
    name: 'Saint-Gobain',
    category: 'Architectural Glass & Mirrors',
    highlight: 'Toughened safety glass, fluted partitions & lacquered shutters',
    renderLogo: () => (
      <svg viewBox="0 0 150 70" className="w-32 h-14 select-none" aria-label="Saint-Gobain">
        {/* Skyline bridge motif */}
        <path
          d="M32 42 L48 28 L55 34 L63 22 L72 30 L80 20 L90 32 L102 25 L118 42"
          fill="none"
          stroke="#0284C7"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M44 42 Q75 18 106 42"
          fill="none"
          stroke="#EF4444"
          strokeWidth="2"
          strokeOpacity="0.85"
        />
        <path d="M74 28 L83 18 L91 29" fill="#F97316" fillOpacity="0.85" />
        <text
          x="75"
          y="55"
          textAnchor="middle"
          fill="#0369A1"
          fontFamily="Plus Jakarta Sans, Arial, sans-serif"
          fontWeight="800"
          fontSize="13.5"
          letterSpacing="0.6"
        >
          SAINT-GOBAIN
        </text>
      </svg>
    ),
  },
  {
    id: 'austin-plywood',
    name: 'Austin Plywood',
    category: 'Marine & BWP Plywood',
    highlight: 'IS:710 Boiling Water Proof calibrated plywood boards',
    renderLogo: () => (
      <svg viewBox="0 0 140 70" className="w-28 h-14 select-none" aria-label="Austin Plywood">
        {/* Decorative red roof line */}
        <path d="M84 18 L92 13 L100 18" fill="none" stroke="#F59E0B" strokeWidth="2.2" strokeLinecap="round" />
        <text
          x="70"
          y="36"
          textAnchor="middle"
          fill="#DC2626"
          fontFamily="Plus Jakarta Sans, Arial, sans-serif"
          fontWeight="900"
          fontSize="20"
          letterSpacing="0.3"
        >
          AUSTIN
        </text>
        <text
          x="70"
          y="52"
          textAnchor="middle"
          fill="#1F2937"
          fontFamily="Plus Jakarta Sans, Arial, sans-serif"
          fontWeight="800"
          fontSize="12.5"
          letterSpacing="1.6"
        >
          PLYWOOD
        </text>
      </svg>
    ),
  },
  {
    id: 'greenply',
    name: 'Greenply',
    category: 'Zero-Emission Plywood & Veneers',
    highlight: 'E-0 certified termite-proof & moisture-resistant core',
    renderLogo: () => (
      <svg viewBox="0 0 140 70" className="w-28 h-14 select-none" aria-label="Greenply">
        {/* Green leaf crest */}
        <path
          d="M52 24 C62 12, 82 12, 92 20 C84 30, 62 32, 52 24 Z"
          fill="#15803D"
        />
        <text
          x="72"
          y="23"
          textAnchor="middle"
          fill="#FFFFFF"
          fontFamily="Plus Jakarta Sans, Arial, sans-serif"
          fontWeight="700"
          fontSize="8.5"
        >
          Green
        </text>
        <text
          x="70"
          y="48"
          textAnchor="middle"
          fill="#15803D"
          fontFamily="Georgia, serif"
          fontStyle="italic"
          fontWeight="700"
          fontSize="22"
          letterSpacing="-0.5"
        >
          Greenply
        </text>
      </svg>
    ),
  },
  {
    id: 'centuryply',
    name: 'CenturyPly',
    category: 'Plywood, Laminates & MDF',
    highlight: 'ViroKill technology & 25-year structural warranty panels',
    renderLogo: () => (
      <svg viewBox="0 0 140 70" className="w-28 h-14 select-none" aria-label="CenturyPly">
        {/* Red octagon / star emblem */}
        <polygon
          points="70,11 79,15 83,24 79,33 70,37 61,33 57,24 61,15"
          fill="#DC2626"
        />
        <path d="M70 15 L70 33 M61 24 L79 24 M64 18 L76 30 M76 18 L64 30" stroke="#FFFFFF" strokeWidth="2.2" />
        <text
          x="70"
          y="53"
          textAnchor="middle"
          fill="#DC2626"
          fontFamily="Plus Jakarta Sans, Arial, sans-serif"
          fontWeight="900"
          fontSize="14.5"
          letterSpacing="0.4"
        >
          CENTURYPLY
        </text>
        <text x="120" y="47" fill="#DC2626" fontSize="6" fontWeight="700">®</text>
      </svg>
    ),
  },
  {
    id: 'ebco',
    name: 'Ebco',
    category: 'Furniture & Kitchen Hardware',
    highlight: 'Intelligent tall units, corner solutions & concealed fittings',
    renderLogo: () => (
      <svg viewBox="0 0 140 70" className="w-28 h-14 select-none" aria-label="ebco">
        <ellipse
          cx="70"
          cy="30"
          rx="34"
          ry="17"
          transform="rotate(-10 70 30)"
          fill="none"
          stroke="#1D4ED8"
          strokeWidth="2.2"
        />
        <text
          x="70"
          y="36"
          textAnchor="middle"
          fill="#1D4ED8"
          fontFamily="Plus Jakarta Sans, Arial, sans-serif"
          fontStyle="italic"
          fontWeight="800"
          fontSize="21"
        >
          ebco
        </text>
        <text x="103" y="18" fill="#1D4ED8" fontSize="8" fontWeight="700">®</text>
        <text
          x="70"
          y="58"
          textAnchor="middle"
          fill="#3B82F6"
          fontFamily="Plus Jakarta Sans, Arial, sans-serif"
          fontSize="8"
          fontWeight="600"
        >
          Simplifying <tspan fill="#EA580C">lives.</tspan>
        </text>
      </svg>
    ),
  },
  {
    id: 'godrej',
    name: 'Godrej Interio & Locking',
    category: 'Smart Locks & Modular Systems',
    highlight: 'Biometric main-door security & precision wardrobe safes',
    renderLogo: () => (
      <svg viewBox="0 0 140 70" className="w-28 h-14 select-none" aria-label="Godrej">
        <defs>
          <linearGradient id="godrejGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#EC4899" />
            <stop offset="55%" stopColor="#9333EA" />
            <stop offset="100%" stopColor="#2563EB" />
          </linearGradient>
        </defs>
        <text
          x="70"
          y="43"
          textAnchor="middle"
          fill="url(#godrejGrad)"
          fontFamily="Georgia, 'Times New Roman', serif"
          fontStyle="italic"
          fontWeight="700"
          fontSize="29"
          letterSpacing="-1"
        >
          Godrej
        </text>
      </svg>
    ),
  },
  {
    id: 'quba',
    name: 'Quba Architectural Hardware',
    category: 'Handles, Locks & Hinges',
    highlight: 'Ergonomic digital locks & concealed architectural door hardware',
    renderLogo: () => (
      <svg viewBox="0 0 140 60" className="w-28 h-12 select-none" aria-label="quba">
        {/* Stylized Q mark */}
        <circle cx="34" cy="30" r="8.5" fill="none" stroke="#111827" strokeWidth="3.2" />
        <path d="M36 31 L42 38" stroke="#DC2626" strokeWidth="3.2" strokeLinecap="round" />
        <text
          x="48"
          y="36"
          fill="#111827"
          fontFamily="Plus Jakarta Sans, Arial, sans-serif"
          fontWeight="800"
          fontSize="21"
          letterSpacing="-0.5"
        >
          quba
        </text>
      </svg>
    ),
  },
  {
    id: 'kajaria',
    name: 'Kajaria Ceramics',
    category: 'Vitrified Tiles & Marble Slabs',
    highlight: 'Large-format Italian look slabs & anti-skid bath surfaces',
    renderLogo: () => (
      <svg viewBox="0 0 140 60" className="w-28 h-12 select-none" aria-label="Kajaria">
        <text
          x="70"
          y="37"
          textAnchor="middle"
          fill="#1E3A8A"
          fontFamily="Plus Jakarta Sans, Arial, sans-serif"
          fontStyle="italic"
          fontWeight="900"
          fontSize="23"
          letterSpacing="-0.5"
        >
          Kajaria
        </text>
      </svg>
    ),
  },
  {
    id: 'jaquar',
    name: 'Jaquar',
    category: 'Bath Fittings & Architectural Lighting',
    highlight: 'Luxury thermostatic diverters, concealed cisterns & LED lighting',
    renderLogo: () => (
      <svg viewBox="0 0 140 60" className="w-28 h-12 select-none" aria-label="Jaquar">
        {/* Double curved vertical strokes */}
        <path
          d="M28 42 Q32 30 34 18 M35 42 Q39 30 41 18"
          fill="none"
          stroke="#0F766E"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
        <text
          x="48"
          y="36"
          fill="#0F5156"
          fontFamily="Plus Jakarta Sans, Arial, sans-serif"
          fontStyle="italic"
          fontWeight="800"
          fontSize="21"
          letterSpacing="-0.4"
        >
          Jaquar
        </text>
      </svg>
    ),
  },
  {
    id: 'dorset',
    name: 'Dorset',
    category: 'Architectural Door Solutions',
    highlight: 'Designer mortise handles & high-security locking systems',
    renderLogo: () => (
      <svg viewBox="0 0 140 60" className="w-28 h-12 select-none" aria-label="dorset">
        <text
          x="70"
          y="38"
          textAnchor="middle"
          fill="#881337"
          fontFamily="Georgia, serif"
          fontStyle="italic"
          fontWeight="700"
          fontSize="24"
          letterSpacing="-0.5"
        >
          dorset
        </text>
      </svg>
    ),
  },
];

export const BrandPartnersSlider: React.FC = () => {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const offsetRef = useRef<number>(0);
  const nudgeVelocityRef = useRef<number>(0);
  const isHoveredRef = useRef<boolean>(false);
  const isDraggingRef = useRef<boolean>(false);
  const dragStartXRef = useRef<number>(0);
  const dragStartOffsetRef = useRef<number>(0);
  const hasDraggedRef = useRef<boolean>(false);

  const [isPaused, setIsPaused] = useState(false);
  const [selectedBrand, setSelectedBrand] = useState<PartnerBrand | null>(null);
  const isPausedRef = useRef<boolean>(false);

  useEffect(() => {
    isPausedRef.current = isPaused;
  }, [isPaused]);

  // Smooth 60fps infinite marquee loop with seamless wrapping and momentum nudges
  useEffect(() => {
    let animationFrameId: number;
    let lastTime = performance.now();

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      const track = trackRef.current;
      if (track) {
        const halfWidth = track.scrollWidth / 2;
        if (halfWidth > 0) {
          // Base gentle glide speed (px/sec)
          const baseSpeed =
            prefersReducedMotion || isPausedRef.current || isHoveredRef.current || isDraggingRef.current
              ? 0
              : 46;

          // Apply continuous glide + smooth decaying arrow nudge momentum
          offsetRef.current += (baseSpeed + nudgeVelocityRef.current) * dt;
          nudgeVelocityRef.current *= Math.pow(0.015, dt); // smooth exponential damping

          if (Math.abs(nudgeVelocityRef.current) < 1) {
            nudgeVelocityRef.current = 0;
          }

          // Wrap seamlessly in either direction
          if (offsetRef.current >= halfWidth) {
            offsetRef.current -= halfWidth;
          } else if (offsetRef.current < 0) {
            offsetRef.current += halfWidth;
          }

          track.style.transform = `translate3d(-${offsetRef.current.toFixed(2)}px, 0, 0)`;
        }
      }

      animationFrameId = requestAnimationFrame(tick);
    };

    animationFrameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(animationFrameId);
  }, []);

  const handleNudge = useCallback((direction: 'prev' | 'next') => {
    // Smooth momentum impulse (~320px travel over ~0.5s)
    nudgeVelocityRef.current += direction === 'next' ? 760 : -760;
  }, []);

  // Touch & Mouse Drag Interactivity
  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    isDraggingRef.current = true;
    hasDraggedRef.current = false;
    dragStartXRef.current = e.clientX;
    dragStartOffsetRef.current = offsetRef.current;
    nudgeVelocityRef.current = 0;
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current) return;
    const delta = dragStartXRef.current - e.clientX;
    if (Math.abs(delta) > 4) {
      hasDraggedRef.current = true;
    }
    const track = trackRef.current;
    if (!track) return;
    const halfWidth = track.scrollWidth / 2;
    let nextOffset = dragStartOffsetRef.current + delta;
    if (halfWidth > 0) {
      nextOffset = ((nextOffset % halfWidth) + halfWidth) % halfWidth;
    }
    offsetRef.current = nextOffset;
  };

  const handlePointerUpOrCancel = () => {
    isDraggingRef.current = false;
  };

  const allSlides = [...PARTNER_BRANDS, ...PARTNER_BRANDS];

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6 select-none">
      {/* Header matching reference image: "Our Brand Partners" */}
      <div className="text-center max-w-2xl mx-auto space-y-2.5 mb-8 sm:mb-10">
        <h2 className="font-serif text-3xl sm:text-4xl lg:text-[42px] font-black tracking-tight leading-tight">
          <span className="text-teal-900">Our Brand</span>{' '}
          <span className="text-bronze-500">Partners</span>
        </h2>
        <p className="text-teal-800/80 text-sm sm:text-base font-normal">
          We work with top quality brands and trusted partners.
        </p>
      </div>

      {/* Rounded White Tray Slider Container (matching reference design) */}
      <div
        className="relative bg-white rounded-[26px] sm:rounded-[30px] border border-sand-200/90 shadow-[0_12px_40px_-10px_rgba(8,46,59,0.09)] py-5 sm:py-7 px-2 sm:px-4 overflow-hidden group/tray"
        onMouseEnter={() => {
          isHoveredRef.current = true;
        }}
        onMouseLeave={() => {
          isHoveredRef.current = false;
          isDraggingRef.current = false;
        }}
      >
        {/* Left & Right Interactive Navigation Arrows (appear cleanly on hover or tap on mobile) */}
        <button
          onClick={() => handleNudge('prev')}
          aria-label="Scroll previous brand partners"
          className="absolute left-2 sm:left-3.5 top-1/2 -translate-y-1/2 z-20 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white/95 hover:bg-teal-900 text-teal-900 hover:text-white border border-sand-300 shadow-md flex items-center justify-center transition-all duration-200 opacity-85 sm:opacity-0 sm:group-hover/tray:opacity-100 hover:scale-105 cursor-pointer"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        <button
          onClick={() => handleNudge('next')}
          aria-label="Scroll next brand partners"
          className="absolute right-2 sm:right-3.5 top-1/2 -translate-y-1/2 z-20 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white/95 hover:bg-teal-900 text-teal-900 hover:text-white border border-sand-300 shadow-md flex items-center justify-center transition-all duration-200 opacity-85 sm:opacity-0 sm:group-hover/tray:opacity-100 hover:scale-105 cursor-pointer"
        >
          <ChevronRight className="w-5 h-5" />
        </button>

        {/* Edge Fade Viewport */}
        <div
          className="overflow-hidden partners-edge-fade cursor-grab active:cursor-grabbing touch-pan-y"
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUpOrCancel}
          onPointerCancel={handlePointerUpOrCancel}
        >
          {/* Seamless Dual-Track Flex Strip */}
          <div
            ref={trackRef}
            className="flex items-center gap-3.5 sm:gap-5 w-max will-change-transform py-2"
          >
            {allSlides.map((brand, idx) => {
              const isSelected = selectedBrand?.id === brand.id;
              return (
                <div
                  key={`${brand.id}-${idx}`}
                  onClick={() => {
                    if (!hasDraggedRef.current) {
                      setSelectedBrand((prev) => (prev?.id === brand.id ? null : brand));
                    }
                  }}
                  onMouseEnter={() => setSelectedBrand(brand)}
                  className={`group relative w-[132px] h-[94px] sm:w-[148px] sm:h-[104px] lg:w-[154px] lg:h-[108px] rounded-2xl bg-white border flex flex-col items-center justify-center p-3 shrink-0 transition-all duration-300 image-sheen-container cursor-pointer ${
                    isSelected
                      ? 'border-bronze-400 shadow-[0_14px_30px_-8px_rgba(185,148,116,0.32)] -translate-y-1.5 scale-[1.03]'
                      : 'border-sand-200/80 shadow-[0_4px_18px_-4px_rgba(8,46,59,0.07)] hover:border-bronze-300 hover:shadow-[0_12px_28px_-8px_rgba(8,46,59,0.14)] hover:-translate-y-1'
                  }`}
                  title={`${brand.name} — ${brand.category}`}
                >
                  <div className="flex items-center justify-center transition-transform duration-300 group-hover:scale-105">
                    {brand.renderLogo()}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Subtle Interactive Partner Detail & Controls Strip */}
      <div className="mt-4 flex flex-col sm:flex-row items-center justify-between gap-3 px-2 min-h-[34px]">
        <div className="flex items-center gap-2 text-xs text-teal-800/90 text-center sm:text-left">
          <ShieldCheck className="w-4 h-4 text-bronze-600 shrink-0" />
          {selectedBrand ? (
            <span className="animate-in fade-in duration-200">
              <strong className="text-teal-950">{selectedBrand.name}</strong>
              <span className="text-bronze-700 font-semibold mx-1.5">•</span>
              <span className="text-teal-800">{selectedBrand.category} — {selectedBrand.highlight}</span>
            </span>
          ) : (
            <span>
              100% genuine factory-sourced materials &amp; hardware with official manufacturer warranties
            </span>
          )}
        </div>

        {/* Play / Pause Toggle */}
        <button
          onClick={() => setIsPaused((prev) => !prev)}
          className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-sand-200/80 hover:bg-sand-300/80 text-teal-900 text-[11px] font-semibold transition-colors cursor-pointer shrink-0"
          aria-label={isPaused ? 'Resume brand slider' : 'Pause brand slider'}
        >
          {isPaused ? (
            <>
              <Play className="w-3 h-3 fill-teal-900" />
              <span>Play Slider</span>
            </>
          ) : (
            <>
              <Pause className="w-3 h-3 fill-teal-900" />
              <span>Pause Slider</span>
            </>
          )}
        </button>
      </div>
    </section>
  );
};
