import React, { useState, useEffect, useCallback, useRef } from 'react';
import { PageId } from '../types';
import { 
  Calendar, 
  ArrowRight, 
  ArrowUpRight, 
  ChevronLeft, 
  ChevronRight, 
  Sparkles, 
  MapPin,
  Play,
  Pause
} from 'lucide-react';

interface HeroImageSliderProps {
  onNavigate: (page: PageId) => void;
  onOpenConsultation: () => void;
}

interface SlideData {
  id: string;
  badge: string;
  headingLine1: string;
  headingLine2: string;
  description: string;
  image: string;
  location: string;
  primaryCtaText: string;
  primaryAction: 'consultation' | 'services' | 'process';
  secondaryCtaText: string;
  secondaryAction: 'projects' | 'services' | 'contact' | 'consultation';
}

const SLIDES: SlideData[] = [
  {
    id: 'slide-1',
    badge: 'INTERIOR DESIGNERS IN HYDERABAD',
    headingLine1: 'Design your space.',
    headingLine2: 'Live your story.',
    description: 'At DGLV Interior Design, we create thoughtfully designed interiors that combine aesthetics, functionality and everyday comfort across Hyderabad.',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=2400&q=85',
    location: 'Jubilee Hills Villa Residence',
    primaryCtaText: 'Book a Free Consultation',
    primaryAction: 'consultation',
    secondaryCtaText: 'Explore Our Projects',
    secondaryAction: 'projects',
  },
  {
    id: 'slide-2',
    badge: 'FULL HOME INTERIORS & VILLAS',
    headingLine1: 'Spaces that',
    headingLine2: 'feel like home.',
    description: 'Complete interior design and execution for modern apartments, independent family homes and luxury villas throughout Hyderabad.',
    image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=2400&q=85',
    location: 'Financial District Sky Sanctuary',
    primaryCtaText: 'View All Services',
    primaryAction: 'services',
    secondaryCtaText: 'Book a Consultation',
    secondaryAction: 'consultation',
  },
  {
    id: 'slide-3',
    badge: 'GERMAN MODULAR KITCHENS & WARDROBES',
    headingLine1: 'Functional beauty.',
    headingLine2: 'Everyday comfort.',
    description: 'Bespoke modular kitchens and custom floor-to-ceiling wardrobes designed for maximum storage, effortless movement and enduring elegance.',
    image: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=2400&q=85',
    location: 'Kokapet Luxury Penthouse',
    primaryCtaText: 'Explore Modular Kitchens',
    primaryAction: 'services',
    secondaryCtaText: 'Explore Projects',
    secondaryAction: 'projects',
  },
  {
    id: 'slide-4',
    badge: 'FROM CONCEPT TO COMPLETION',
    headingLine1: 'Honoring vision.',
    headingLine2: 'Flawless execution.',
    description: 'Structured 7-step turnkey process from 3D design and physical material selection to factory manufacturing and snag-free handover.',
    image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=2400&q=85',
    location: 'Banjara Hills Contemporary Estate',
    primaryCtaText: 'Discover Our Process',
    primaryAction: 'process',
    secondaryCtaText: 'Contact DGLV',
    secondaryAction: 'contact',
  },
];

const SLIDE_DURATION_MS = 4000;

export const HeroImageSlider: React.FC<HeroImageSliderProps> = ({
  onNavigate,
  onOpenConsultation,
}) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [progressKey, setProgressKey] = useState(0);
  const touchStartX = useRef<number | null>(null);
  const touchEndX = useRef<number | null>(null);

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % SLIDES.length);
    setProgressKey((prev) => prev + 1);
  }, []);

  const prevSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev - 1 + SLIDES.length) % SLIDES.length);
    setProgressKey((prev) => prev + 1);
  }, []);

  const goToSlide = (idx: number) => {
    setCurrentSlide(idx);
    setProgressKey((prev) => prev + 1);
  };

  // Auto-slide effect (every 6s, paused on hover)
  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(() => {
      nextSlide();
    }, SLIDE_DURATION_MS);
    return () => clearInterval(interval);
  }, [isPaused, nextSlide, progressKey]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') prevSlide();
      if (e.key === 'ArrowRight') nextSlide();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [prevSlide, nextSlide]);

  // Mobile swipe gestures
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.targetTouches[0].clientX;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    touchEndX.current = e.targetTouches[0].clientX;
  };

  const handleTouchEnd = () => {
    if (!touchStartX.current || !touchEndX.current) return;
    const distance = touchStartX.current - touchEndX.current;
    if (distance > 50) nextSlide();
    if (distance < -50) prevSlide();
    touchStartX.current = null;
    touchEndX.current = null;
  };

  const handleAction = (action: string) => {
    if (action === 'consultation') {
      onOpenConsultation();
    } else if (action === 'projects') {
      onNavigate('projects');
    } else if (action === 'services') {
      onNavigate('services');
    } else if (action === 'process') {
      onNavigate('how-we-work');
    } else if (action === 'contact') {
      onNavigate('contact');
    }
  };

  return (
    <section 
      className="relative w-full h-[88vh] min-h-[640px] max-h-[880px] overflow-hidden select-none bg-teal-950"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      aria-roledescription="carousel"
      aria-label="DGLV Interior Design Showcase"
    >
      {/* Top Luxury Progress Line */}
      <div className="absolute top-0 left-0 right-0 z-30 h-1 bg-white/10">
        <div 
          key={progressKey}
          className={`h-full bg-gradient-to-r from-bronze-400 via-bronze-300 to-bronze-500 shadow-[0_0_8px_rgba(185,148,116,0.8)] animate-progress-fill ${
            isPaused ? 'paused' : ''
          }`}
          style={{ animationDuration: `${SLIDE_DURATION_MS}ms` }}
        />
      </div>

      {/* Background Slides with Ken Burns Animations */}
      {SLIDES.map((slide, index) => {
        const isActive = index === currentSlide;
        // Different animation variant for each slide to create dynamic cinematic feeling
        const kenBurnsClass = `animate-kenburns-${index % 4}`;

        return (
          <div
            key={slide.id}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              isActive ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
            }`}
          >
            {/* Background Image with custom Ken Burns zoom & drift */}
            <div className="w-full h-full overflow-hidden">
              <img
                src={slide.image}
                alt={slide.headingLine1}
                className={`w-full h-full object-cover object-center ${
                  isActive ? kenBurnsClass : 'scale-100'
                }`}
              />
            </div>

            {/* Dark Cinematic Vignette & Deep Teal Overlays */}
            <div className="absolute inset-0 bg-teal-950/75" />
            <div className="absolute inset-0 bg-gradient-to-t from-teal-950/90 via-transparent to-black/45" />

            {/* Subtle Ambient Grain/Glow Overlay for high-end editorial feel */}
            <div className="absolute inset-0 bg-radial-gradient from-transparent via-transparent to-teal-950/60 pointer-events-none" />
          </div>
        );
      })}

      {/* Slide Content Layer with Staggered Keyframe Animation */}
      <div className="relative z-20 h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col justify-center">
        <div 
          key={currentSlide} 
          className="max-w-3xl space-y-5 sm:space-y-6 pt-24 sm:pt-28 lg:pt-32"
        >
          {/* Badge: White solid pill with slide-up reveal */}
          <div className="animate-reveal-1">
            <span className="inline-flex items-center gap-2 bg-white text-teal-950 font-bold uppercase tracking-[0.18em] text-[10px] sm:text-xs px-3.5 sm:px-4 py-1.5 sm:py-2 rounded-sm shadow-md transition-transform hover:scale-105">
              <span className="w-1.5 h-1.5 rounded-full bg-bronze-600 animate-pulse"></span>
              <span>{SLIDES[currentSlide].badge}</span>
            </span>
          </div>

          {/* Enormous Two-Tone Typography with Staggered Reveal */}
          <div className="space-y-1 sm:space-y-2">
            <h1 className="font-serif text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-white leading-[1.04]">
              <span className="block text-white animate-reveal-2 drop-shadow-md">
                {SLIDES[currentSlide].headingLine1}
              </span>
              <span className="block text-bronze-400 font-serif animate-reveal-3 drop-shadow-[0_2px_15px_rgba(185,148,116,0.35)]">
                {SLIDES[currentSlide].headingLine2}
              </span>
            </h1>
          </div>

          {/* Subtitle / Description */}
          <p className="text-sand-200 text-sm sm:text-base lg:text-lg max-w-2xl leading-relaxed font-normal animate-reveal-4 drop-shadow-sm">
            {SLIDES[currentSlide].description}
          </p>

          {/* CTAs with Staggered Elevation & Hover Shimmer */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4 pt-3 sm:pt-4 animate-reveal-5">
            <button
              onClick={() => handleAction(SLIDES[currentSlide].primaryAction)}
              className="relative overflow-hidden px-8 py-4 rounded-full bg-bronze-500 hover:bg-bronze-400 text-teal-950 font-bold text-sm sm:text-base transition-all duration-300 shadow-lg hover:shadow-brand flex items-center justify-center gap-2.5 group cursor-pointer hover:scale-[1.02] active:scale-[0.98]"
            >
              {/* Button Shimmer Ray */}
              <span className="absolute top-0 -left-[100%] w-full h-full bg-gradient-to-r from-transparent via-white/30 to-transparent group-hover:left-[100%] transition-all duration-700 ease-in-out pointer-events-none" />
              
              <Calendar className="w-4 h-4 text-teal-950" />
              <span>{SLIDES[currentSlide].primaryCtaText}</span>
              <ArrowRight className="w-4 h-4 text-teal-950 group-hover:translate-x-1.5 transition-transform duration-300" />
            </button>

            <button
              onClick={() => handleAction(SLIDES[currentSlide].secondaryAction)}
              className="px-7 py-4 rounded-full bg-white/10 hover:bg-white/20 text-white border border-white/25 hover:border-bronze-300/60 backdrop-blur-md font-semibold text-sm sm:text-base transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer hover:scale-[1.02] active:scale-[0.98]"
            >
              <span>{SLIDES[currentSlide].secondaryCtaText}</span>
              <ArrowUpRight className="w-4 h-4 text-sand-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </button>
          </div>

          {/* Current Project Location Tag */}
          <div className="pt-2 flex items-center gap-2 text-xs text-sand-300/90 animate-reveal-5">
            <MapPin className="w-3.5 h-3.5 text-bronze-400 shrink-0 animate-bounce" />
            <span className="tracking-wide">Featured Project: <strong>{SLIDES[currentSlide].location}</strong></span>
          </div>

        </div>
      </div>

      {/* Navigation Arrows: Left (<) and Right (>) on Edges with Micro-interactions */}
      <button
        onClick={prevSlide}
        className="group absolute left-3 sm:left-6 lg:left-8 top-1/2 -translate-y-1/2 z-30 w-11 h-11 sm:w-13 sm:h-13 rounded-full flex items-center justify-center text-white/80 hover:text-white bg-teal-950/45 hover:bg-teal-900/95 backdrop-blur-md border border-white/15 hover:border-bronze-400 transition-all duration-300 shadow-xl cursor-pointer focus:outline-none hover:scale-110 active:scale-95"
        aria-label="Previous slide"
      >
        <ChevronLeft className="w-6 h-6 sm:w-7 sm:h-7 stroke-[2] group-hover:-translate-x-0.5 transition-transform duration-200" />
      </button>

      <button
        onClick={nextSlide}
        className="group absolute right-3 sm:right-6 lg:right-8 top-1/2 -translate-y-1/2 z-30 w-11 h-11 sm:w-13 sm:h-13 rounded-full flex items-center justify-center text-white/80 hover:text-white bg-teal-950/45 hover:bg-teal-900/95 backdrop-blur-md border border-white/15 hover:border-bronze-400 transition-all duration-300 shadow-xl cursor-pointer focus:outline-none hover:scale-110 active:scale-95"
        aria-label="Next slide"
      >
        <ChevronRight className="w-6 h-6 sm:w-7 sm:h-7 stroke-[2] group-hover:translate-x-0.5 transition-transform duration-200" />
      </button>

      {/* Interactive Desktop Mini-Thumbnails Strip on Bottom-Right */}
      <div className="hidden lg:flex absolute bottom-8 right-8 z-30 items-center gap-3 bg-black/40 backdrop-blur-md p-2 rounded-2xl border border-white/15 shadow-2xl">
        {SLIDES.map((slide, idx) => {
          const isActive = idx === currentSlide;
          return (
            <button
              key={slide.id}
              onClick={() => goToSlide(idx)}
              className={`group/thumb relative w-20 h-13 rounded-xl overflow-hidden border-2 transition-all duration-300 cursor-pointer ${
                isActive
                  ? 'border-bronze-400 scale-105 shadow-[0_0_12px_rgba(185,148,116,0.6)]'
                  : 'border-transparent opacity-60 hover:opacity-100 hover:scale-100'
              }`}
              title={`Switch to ${slide.headingLine1}`}
            >
              <img
                src={slide.image}
                alt={slide.headingLine1}
                className="w-full h-full object-cover group-hover/thumb:scale-110 transition-transform duration-500"
              />
              <span className="absolute inset-0 bg-black/25 group-hover/thumb:bg-transparent transition-colors" />
              <span className="absolute bottom-1 right-1 text-[9px] font-bold text-white bg-black/60 px-1 rounded">
                0{idx + 1}
              </span>
            </button>
          );
        })}
      </div>

      {/* Slide Indicators / Dots at bottom center */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-30 flex items-center gap-2.5 bg-black/40 backdrop-blur-md px-4 py-2 rounded-full border border-white/10 shadow-lg">
        {SLIDES.map((_, idx) => {
          const isActive = idx === currentSlide;
          return (
            <button
              key={idx}
              onClick={() => goToSlide(idx)}
              className={`transition-all duration-500 rounded-full cursor-pointer ${
                isActive
                  ? 'w-8 h-2.5 bg-bronze-400 shadow-[0_0_10px_rgba(185,148,116,0.8)]'
                  : 'w-2.5 h-2.5 bg-white/40 hover:bg-white/80 hover:scale-125'
              }`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          );
        })}

        {/* Play/Pause indicator icon */}
        <button
          onClick={() => setIsPaused(!isPaused)}
          className="ml-1 text-white/70 hover:text-white transition-colors"
          title={isPaused ? "Resume auto-slide" : "Pause auto-slide"}
          aria-label={isPaused ? "Resume auto-slide" : "Pause auto-slide"}
        >
          {isPaused ? <Play className="w-3 h-3 fill-white" /> : <Pause className="w-3 h-3 fill-white" />}
        </button>
      </div>

      {/* Mobile Slide Counter on bottom right */}
      <div className="flex lg:hidden absolute bottom-6 right-4 z-30 items-center gap-1.5 text-xs font-semibold tracking-wider text-sand-300 bg-black/40 backdrop-blur-sm px-3 py-1.5 rounded-full border border-white/10">
        <span className="text-bronze-400 font-bold">0{currentSlide + 1}</span>
        <span className="opacity-50">/</span>
        <span>0{SLIDES.length}</span>
      </div>
    </section>
  );
};
