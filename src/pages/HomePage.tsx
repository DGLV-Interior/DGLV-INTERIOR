import React from 'react';
import { PageId, Project } from '../types';
import { PROJECTS_DATA } from '../data/mockData';
import { CostCalculator } from '../components/CostCalculator';
import { HeroImageSlider } from '../components/HeroImageSlider';
import { BrandPartnersSlider } from '../components/BrandPartnersSlider';
import { 
  ArrowRight, 
  ArrowUpRight, 
  Sparkles, 
  Calendar, 
  CheckCircle2, 
  Home as HomeIcon, 
  Layers, 
  Compass, 
  Hammer, 
  ShieldCheck, 
  Ruler, 
  Palette, 
  Eye, 
  Heart, 
  MapPin, 
  ChevronRight,
  Award
} from 'lucide-react';

interface HomePageProps {
  onNavigate: (page: PageId) => void;
  onOpenConsultation: () => void;
  onSelectProject: (project: Project) => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  onNavigate,
  onOpenConsultation,
  onSelectProject,
}) => {
  const featuredProjects = PROJECTS_DATA.slice(0, 3);

  return (
    <div className="space-y-16 sm:space-y-24 pb-16">
      
      {/* 1. CINEMATIC HERO IMAGE SLIDER (MATCHING REFERENCE DESIGN) */}
      <HeroImageSlider 
        onNavigate={onNavigate}
        onOpenConsultation={onOpenConsultation}
      />

      {/* INTRODUCTORY BRAND NARRATIVE */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 space-y-4 text-center lg:text-left">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sand-200 text-teal-900 text-xs font-semibold tracking-wide">
              <Sparkles className="w-3.5 h-3.5 text-bronze-600" />
              <span>Design Your Space. Live Your Story.</span>
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-black text-teal-950 leading-tight">
              Interior Designers in Hyderabad Creating Spaces That Feel Like Home
            </h2>
            <p className="text-teal-900/80 text-sm sm:text-base leading-relaxed">
              At DGLV Interior Design, we create thoughtfully designed interiors that combine aesthetics, functionality and everyday comfort. From modern apartments and spacious villas to modular kitchens, wardrobes and office interiors, our team brings your ideas to life with a complete design and execution approach.
            </p>
            <p className="text-teal-900/80 text-xs sm:text-sm leading-relaxed">
              Whether you are building a new home or transforming an existing space, we help you plan every detail—from space planning and materials to lighting, furniture and final execution.
            </p>
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4 pt-3 sm:pt-4 animate-reveal-5">
            <button
              onClick={onOpenConsultation}
              className="px-6 py-3.5 rounded-full bg-teal-900 hover:bg-bronze-500 hover:text-teal-950 text-white font-semibold text-sm transition-all shadow-md text-center flex items-center justify-center gap-2"
            >
              <Calendar className="w-4 h-4 text-bronze-300" />
              <span>Book a Free Consultation</span>
            </button>
            <button
              onClick={() => onNavigate('projects')}
              className="px-6 py-3.5 rounded-full border border-sand-400 bg-white hover:bg-sand-50 text-teal-950 font-semibold text-sm transition-all text-center flex items-center justify-center gap-2"
            >
              <span>Explore Our Projects</span>
              <ArrowUpRight className="w-4 h-4 text-teal-700" />
            </button>
            </div>
          </div>
          <div className="lg:col-span-6 flex flex-col sm:flex-row lg:flex-col gap-3 justify-center">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white aspect-[4/5] image-sheen-container">
              <img
                src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=80"
                alt="DGLV Interior Design Philosophy"
                className="w-full h-full object-cover transition-transform duration-1000 ease-out group-hover:scale-108 group-hover:rotate-[0.5deg]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-teal-950/85 via-teal-950/20 to-transparent flex flex-col justify-end p-6 text-white transition-opacity duration-500">
                <div className="inline-flex items-center gap-1.5 self-start px-2.5 py-1 rounded-full bg-bronze-500/90 text-teal-950 font-bold text-[10px] uppercase tracking-wider mb-2 backdrop-blur-xs">
                  <span>Experience Studio</span>
                </div>
                <span className="font-serif text-xl font-bold">Hyderabad Design Studio</span>
                <p className="text-xs text-sand-200 mt-1">Where timeless aesthetics meet everyday functionality.</p>
              </div>
            </div>
            {/* Ambient decorative glowing corner */}
            <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-bronze-400/20 rounded-full blur-2xl pointer-events-none -z-10 group-hover:bg-bronze-400/35 transition-colors duration-700" />

          </div>
        </div>
      </section>


      {/* 2. COMPLETE INTERIOR DESIGN SOLUTIONS IN HYDERABAD */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-14">
          <span className="text-xs font-bold uppercase tracking-wider text-bronze-700 bg-sand-200 px-3.5 py-1 rounded-full">
            Tailored Services
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-black text-teal-950 tracking-tight">
            Complete Interior Design Solutions in Hyderabad
          </h2>
          <p className="text-teal-900/80 text-base sm:text-lg leading-relaxed">
            Your home should reflect the way you live. Our interior design solutions are planned around your space, lifestyle, preferences and requirements.
          </p>
        </div>

        {/* 6 Solution Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          
          {/* 1. Full Home Interiors */}
          <div 
            onClick={() => onNavigate('services')}
            className="bg-white rounded-3xl p-6 sm:p-7 border border-sand-300 shadow-soft hover:shadow-[0_22px_45px_-12px_rgba(8,46,59,0.16)] hover:-translate-y-1.5 transition-all duration-500 flex flex-col justify-between group cursor-pointer"
          >
            <div className="space-y-4">
              <div className="w-full h-52 rounded-2xl overflow-hidden relative image-sheen-container shadow-sm">
                <img
                  src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80"
                  alt="Full Home Interiors"
                  className="w-full h-full object-cover group-hover:scale-110 group-hover:rotate-[0.5deg] transition-all duration-700 ease-out"
                />
                <span className="absolute top-3 left-3 z-10 bg-teal-900/85 backdrop-blur-md text-white text-[11px] font-semibold px-2.5 py-1 rounded-full border border-white/10 group-hover:bg-bronze-500 group-hover:text-teal-950 transition-colors duration-300">
                  Turnkey Homes
                </span>

                {/* Floating Hover Glass Pill */}
                <div className="absolute inset-0 bg-gradient-to-t from-teal-950/75 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-between p-3.5 z-10">
                  <span className="bg-white/95 backdrop-blur-md text-teal-950 text-[11px] font-bold px-3 py-1.5 rounded-full shadow-md transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300 flex items-center gap-1.5">
                    <span>Explore Solutions</span>
                    <ArrowRight className="w-3.5 h-3.5 text-bronze-600" />
                  </span>
                </div>
              </div>
              <h3 className="font-serif text-2xl font-bold text-teal-950 group-hover:text-bronze-600 transition-colors duration-200">
                Full Home Interiors
              </h3>
              <p className="text-teal-900/80 text-sm leading-relaxed">
                Complete interior design solutions for apartments, independent homes and villas.
              </p>
            </div>
            <button
              onClick={(e) => { e.stopPropagation(); onNavigate('services'); }}
              className="mt-6 pt-4 border-t border-sand-200 text-xs font-bold uppercase tracking-wider text-teal-950 group-hover:text-bronze-600 flex items-center justify-between"
            >
              <span>Explore Full Home</span>
              <ChevronRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
            </button>
          </div>

          {/* 2. Modular Kitchens */}
          <div 
            onClick={() => onNavigate('services')}
            className="bg-white rounded-3xl p-6 sm:p-7 border border-sand-300 shadow-soft hover:shadow-[0_22px_45px_-12px_rgba(8,46,59,0.16)] hover:-translate-y-1.5 transition-all duration-500 flex flex-col justify-between group cursor-pointer"
          >
            <div className="space-y-4">
              <div className="w-full h-52 rounded-2xl overflow-hidden relative image-sheen-container shadow-sm">
                <img
                  src="https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=800&q=80"
                  alt="Modular Kitchens"
                  className="w-full h-full object-cover group-hover:scale-110 group-hover:rotate-[0.5deg] transition-all duration-700 ease-out"
                />
                <span className="absolute top-3 left-3 z-10 bg-teal-900/85 backdrop-blur-md text-white text-[11px] font-semibold px-2.5 py-1 rounded-full border border-white/10 group-hover:bg-bronze-500 group-hover:text-teal-950 transition-colors duration-300">
                  Ergonomic Cooking
                </span>

                <div className="absolute inset-0 bg-gradient-to-t from-teal-950/75 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-between p-3.5 z-10">
                  <span className="bg-white/95 backdrop-blur-md text-teal-950 text-[11px] font-bold px-3 py-1.5 rounded-full shadow-md transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300 flex items-center gap-1.5">
                    <span>Explore Kitchens</span>
                    <ArrowRight className="w-3.5 h-3.5 text-bronze-600" />
                  </span>
                </div>
              </div>
              <h3 className="font-serif text-2xl font-bold text-teal-950 group-hover:text-bronze-600 transition-colors duration-200">
                Modular Kitchens
              </h3>
              <p className="text-teal-900/80 text-sm leading-relaxed">
                Functional and stylish kitchens designed for efficient storage, easy movement and everyday cooking.
              </p>
            </div>
            <button
              onClick={(e) => { e.stopPropagation(); onNavigate('services'); }}
              className="mt-6 pt-4 border-t border-sand-200 text-xs font-bold uppercase tracking-wider text-teal-950 group-hover:text-bronze-600 flex items-center justify-between"
            >
              <span>Explore Kitchens</span>
              <ChevronRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
            </button>
          </div>

          {/* 3. Wardrobes & Storage */}
          <div 
            onClick={() => onNavigate('services')}
            className="bg-white rounded-3xl p-6 sm:p-7 border border-sand-300 shadow-soft hover:shadow-[0_22px_45px_-12px_rgba(8,46,59,0.16)] hover:-translate-y-1.5 transition-all duration-500 flex flex-col justify-between group cursor-pointer"
          >
            <div className="space-y-4">
              <div className="w-full h-52 rounded-2xl overflow-hidden relative image-sheen-container shadow-sm">
                <img
                  src="https://images.unsplash.com/photo-1558997519-83ea9252edf8?auto=format&fit=crop&w=800&q=80"
                  alt="Wardrobes & Storage"
                  className="w-full h-full object-cover group-hover:scale-110 group-hover:rotate-[0.5deg] transition-all duration-700 ease-out"
                />
                <span className="absolute top-3 left-3 z-10 bg-teal-900/85 backdrop-blur-md text-white text-[11px] font-semibold px-2.5 py-1 rounded-full border border-white/10 group-hover:bg-bronze-500 group-hover:text-teal-950 transition-colors duration-300">
                  Smart Storage
                </span>

                <div className="absolute inset-0 bg-gradient-to-t from-teal-950/75 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-between p-3.5 z-10">
                  <span className="bg-white/95 backdrop-blur-md text-teal-950 text-[11px] font-bold px-3 py-1.5 rounded-full shadow-md transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300 flex items-center gap-1.5">
                    <span>Explore Wardrobes</span>
                    <ArrowRight className="w-3.5 h-3.5 text-bronze-600" />
                  </span>
                </div>
              </div>
              <h3 className="font-serif text-2xl font-bold text-teal-950 group-hover:text-bronze-600 transition-colors duration-200">
                Wardrobes & Storage
              </h3>
              <p className="text-teal-900/80 text-sm leading-relaxed">
                Custom-designed wardrobes and storage solutions that maximise space while maintaining a clean look.
              </p>
            </div>
            <button
              onClick={(e) => { e.stopPropagation(); onNavigate('services'); }}
              className="mt-6 pt-4 border-t border-sand-200 text-xs font-bold uppercase tracking-wider text-teal-950 group-hover:text-bronze-600 flex items-center justify-between"
            >
              <span>Explore Wardrobes</span>
              <ChevronRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
            </button>
          </div>

          {/* 4. Living Room Interiors */}
          <div 
            onClick={() => onNavigate('services')}
            className="bg-white rounded-3xl p-6 sm:p-7 border border-sand-300 shadow-soft hover:shadow-[0_22px_45px_-12px_rgba(8,46,59,0.16)] hover:-translate-y-1.5 transition-all duration-500 flex flex-col justify-between group cursor-pointer"
          >
            <div className="space-y-4">
              <div className="w-full h-52 rounded-2xl overflow-hidden relative image-sheen-container shadow-sm">
                <img
                  src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=800&q=80"
                  alt="Living Room Interiors"
                  className="w-full h-full object-cover group-hover:scale-110 group-hover:rotate-[0.5deg] transition-all duration-700 ease-out"
                />
                <span className="absolute top-3 left-3 z-10 bg-teal-900/85 backdrop-blur-md text-white text-[11px] font-semibold px-2.5 py-1 rounded-full border border-white/10 group-hover:bg-bronze-500 group-hover:text-teal-950 transition-colors duration-300">
                  Social & Cozy
                </span>

                <div className="absolute inset-0 bg-gradient-to-t from-teal-950/75 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-between p-3.5 z-10">
                  <span className="bg-white/95 backdrop-blur-md text-teal-950 text-[11px] font-bold px-3 py-1.5 rounded-full shadow-md transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300 flex items-center gap-1.5">
                    <span>Explore Living</span>
                    <ArrowRight className="w-3.5 h-3.5 text-bronze-600" />
                  </span>
                </div>
              </div>
              <h3 className="font-serif text-2xl font-bold text-teal-950 group-hover:text-bronze-600 transition-colors duration-200">
                Living Room Interiors
              </h3>
              <p className="text-teal-900/80 text-sm leading-relaxed">
                Comfortable, elegant living spaces with thoughtfully planned furniture, lighting, storage and finishes.
              </p>
            </div>
            <button
              onClick={(e) => { e.stopPropagation(); onNavigate('services'); }}
              className="mt-6 pt-4 border-t border-sand-200 text-xs font-bold uppercase tracking-wider text-teal-950 group-hover:text-bronze-600 flex items-center justify-between"
            >
              <span>Explore Living Rooms</span>
              <ChevronRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
            </button>
          </div>

          {/* 5. Bedroom Interiors */}
          <div 
            onClick={() => onNavigate('services')}
            className="bg-white rounded-3xl p-6 sm:p-7 border border-sand-300 shadow-soft hover:shadow-[0_22px_45px_-12px_rgba(8,46,59,0.16)] hover:-translate-y-1.5 transition-all duration-500 flex flex-col justify-between group cursor-pointer"
          >
            <div className="space-y-4">
              <div className="w-full h-52 rounded-2xl overflow-hidden relative image-sheen-container shadow-sm">
                <img
                  src="https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=800&q=80"
                  alt="Bedroom Interiors"
                  className="w-full h-full object-cover group-hover:scale-110 group-hover:rotate-[0.5deg] transition-all duration-700 ease-out"
                />
                <span className="absolute top-3 left-3 z-10 bg-teal-900/85 backdrop-blur-md text-white text-[11px] font-semibold px-2.5 py-1 rounded-full border border-white/10 group-hover:bg-bronze-500 group-hover:text-teal-950 transition-colors duration-300">
                  Sanctuary
                </span>

                <div className="absolute inset-0 bg-gradient-to-t from-teal-950/75 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-between p-3.5 z-10">
                  <span className="bg-white/95 backdrop-blur-md text-teal-950 text-[11px] font-bold px-3 py-1.5 rounded-full shadow-md transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300 flex items-center gap-1.5">
                    <span>Explore Bedrooms</span>
                    <ArrowRight className="w-3.5 h-3.5 text-bronze-600" />
                  </span>
                </div>
              </div>
              <h3 className="font-serif text-2xl font-bold text-teal-950 group-hover:text-bronze-600 transition-colors duration-200">
                Bedroom Interiors
              </h3>
              <p className="text-teal-900/80 text-sm leading-relaxed">
                Personalised bedrooms designed for comfort, relaxation and practical storage.
              </p>
            </div>
            <button
              onClick={(e) => { e.stopPropagation(); onNavigate('services'); }}
              className="mt-6 pt-4 border-t border-sand-200 text-xs font-bold uppercase tracking-wider text-teal-950 group-hover:text-bronze-600 flex items-center justify-between"
            >
              <span>Explore Bedrooms</span>
              <ChevronRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
            </button>
          </div>

          {/* 6. Office Interiors */}
          <div 
            onClick={() => onNavigate('services')}
            className="bg-white rounded-3xl p-6 sm:p-7 border border-sand-300 shadow-soft hover:shadow-[0_22px_45px_-12px_rgba(8,46,59,0.16)] hover:-translate-y-1.5 transition-all duration-500 flex flex-col justify-between group cursor-pointer"
          >
            <div className="space-y-4">
              <div className="w-full h-52 rounded-2xl overflow-hidden relative image-sheen-container shadow-sm">
                <img
                  src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80"
                  alt="Office Interiors"
                  className="w-full h-full object-cover group-hover:scale-110 group-hover:rotate-[0.5deg] transition-all duration-700 ease-out"
                />
                <span className="absolute top-3 left-3 z-10 bg-teal-900/85 backdrop-blur-md text-white text-[11px] font-semibold px-2.5 py-1 rounded-full border border-white/10 group-hover:bg-bronze-500 group-hover:text-teal-950 transition-colors duration-300">
                  Productivity
                </span>

                <div className="absolute inset-0 bg-gradient-to-t from-teal-950/75 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-between p-3.5 z-10">
                  <span className="bg-white/95 backdrop-blur-md text-teal-950 text-[11px] font-bold px-3 py-1.5 rounded-full shadow-md transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300 flex items-center gap-1.5">
                    <span>Explore Offices</span>
                    <ArrowRight className="w-3.5 h-3.5 text-bronze-600" />
                  </span>
                </div>
              </div>
              <h3 className="font-serif text-2xl font-bold text-teal-950 group-hover:text-bronze-600 transition-colors duration-200">
                Office Interiors
              </h3>
              <p className="text-teal-900/80 text-sm leading-relaxed">
                Professional and functional office environments designed to support productivity and your brand identity.
              </p>
            </div>
            <button
              onClick={(e) => { e.stopPropagation(); onNavigate('services'); }}
              className="mt-6 pt-4 border-t border-sand-200 text-xs font-bold uppercase tracking-wider text-teal-950 group-hover:text-bronze-600 flex items-center justify-between"
            >
              <span>Explore Office Interiors</span>
              <ChevronRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
            </button>
          </div>

        </div>

        {/* View All Services CTA */}
        <div className="text-center mt-12">
          <button
            onClick={() => onNavigate('services')}
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-sand-200 hover:bg-sand-300 text-teal-950 font-semibold text-sm transition-all shadow-xs"
          >
            <span>View All Services</span>
            <ArrowRight className="w-4 h-4 text-teal-700" />
          </button>
        </div>
      </section>


      {/* 3. OUR METHODOLOGY: FROM CONCEPT TO COMPLETION (MATCHING REFERENCE DESIGN) */}
      <section className="bg-[#051F27] text-white py-16 sm:py-24 lg:py-28 relative overflow-hidden border-y border-teal-900 select-none">
        
        {/* Top-Right Decorative Architectural Arch Framing Luxury Living Space */}
        <div className="absolute top-0 right-0 w-[55%] sm:w-[48%] lg:w-[42%] h-[40%] sm:h-[48%] lg:h-[56%] z-0 pointer-events-none hidden md:block">
          {/* Concentric Golden Outer Ring */}
          <div className="absolute top-0 right-0 w-full h-full rounded-bl-[180px] lg:rounded-bl-[280px] border-b-[2px] border-l-[2px] border-[#C5A280]/20 -translate-y-3 translate-x-3 pointer-events-none" />
          
          {/* Main Curved Arch Frame with Luxury Living Room Visual */}
          <div className="relative w-full h-full rounded-bl-[160px] lg:rounded-bl-[260px] overflow-hidden border-b-[3px] border-l-[3px] border-[#C5A280]/50 shadow-[0_20px_50px_rgba(0,0,0,0.6)]">
            <img
              src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1600&q=85"
              alt="Luxury interior design space"
              className="w-full h-full object-cover object-center scale-105"
            />
            {/* Subtle Warm Vignette Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#051F27]/70 via-transparent to-black/25" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#051F27]/60 via-transparent to-transparent" />
          </div>
        </div>

        {/* Bottom-Right Subtle Botanical Foliage Silhouette */}
        <div className="absolute -bottom-8 -right-8 w-64 h-64 lg:w-80 lg:h-80 opacity-20 pointer-events-none z-0 text-[#C5A280]">
          <svg viewBox="0 0 200 200" fill="currentColor" className="w-full h-full">
            <path d="M190 200c-20-40-50-60-80-70 30-5 60 10 80 40v30zm-40 0c-15-50-45-75-75-85 25 0 55 20 75 55v30zm-50 0c-10-60-35-90-65-100 20 5 45 35 65 70v30zm-50 0c-5-70-20-100-50-110 15 15 35 50 50 85v25z"/>
          </svg>
        </div>

        {/* Ambient Subtle Wave Curve in Background */}
        <div className="absolute inset-0 pointer-events-none opacity-25">
          <svg viewBox="0 0 1440 600" fill="none" className="w-full h-full object-cover">
            <path d="M-100 200 C 300 350, 700 150, 1100 300 C 1300 380, 1500 250, 1600 320" stroke="#C5A280" strokeWidth="1" strokeOpacity="0.3" />
            <path d="M-100 300 C 250 450, 750 250, 1150 420 C 1350 490, 1550 360, 1650 430" stroke="#0B3947" strokeWidth="2" />
          </svg>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          {/* Header Block (Left Aligned matching Reference) */}
          <div className="max-w-2xl space-y-4 mb-12 sm:mb-16">
            
            {/* Pill Badge with extending horizontal accent line */}
            <div className="flex items-center gap-4">
              <div className="px-4 py-1 rounded-full border border-[#C5A280]/80 text-[#C5A280] text-[11px] sm:text-xs font-bold uppercase tracking-[0.2em] inline-flex items-center bg-[#072B36]/60 backdrop-blur-xs shadow-xs">
                OUR METHODOLOGY
              </div>
              <div className="w-16 h-px bg-[#C5A280]/60 hidden sm:block" />
            </div>

            {/* Main Headline: "From Concept to Completion" with Concept in Warm Bronze */}
            <h2 className="text-3xl sm:text-5xl lg:text-[54px] font-black text-white tracking-tight leading-[1.12]">
              From <span className="text-[#C5A280] font-black">Concept</span> to Completion
            </h2>

            {/* Description */}
            <p className="text-sand-200/85 text-sm sm:text-base leading-relaxed max-w-xl font-normal pt-1">
              A beautiful interior needs more than good ideas. It needs careful planning and reliable execution. At DGLV, we bring design, material selection and execution together through a structured process.
            </p>
          </div>

          {/* 6 Methodology Process Cards (3 Columns x 2 Rows) */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
            
            {/* 01 — Understand */}
            <div className="bg-gradient-to-br from-[#0B3947]/95 via-[#072C38]/95 to-[#041F28] rounded-[22px] p-5 sm:p-6 border border-[#C5A280]/35 shadow-[0_12px_30px_rgba(2,15,20,0.5)] hover:border-[#C5A280]/80 hover:shadow-[0_16px_36px_rgba(197,162,128,0.18)] hover:-translate-y-1 transition-all duration-300 flex items-center gap-4 sm:gap-5 group cursor-pointer">
              {/* Circular Bronze Icon Badge */}
              <div className="w-16 h-16 sm:w-[68px] sm:h-[68px] rounded-full bg-gradient-to-br from-[#D8B490] via-[#C5A280] to-[#B08964] text-[#072B36] flex items-center justify-center shrink-0 shadow-md group-hover:scale-105 transition-transform duration-300">
                <svg className="w-8 h-8 stroke-[#072B36] fill-none stroke-[2] stroke-linecap-round stroke-linejoin-round" viewBox="0 0 24 24">
                  <path d="M12 2v2" />
                  <path d="M12 20v2" />
                  <path d="m4.93 4.93 1.41 1.41" />
                  <path d="m17.66 17.66 1.41 1.41" />
                  <path d="M2 12h2" />
                  <path d="M20 12h2" />
                  <path d="m6.34 17.66-1.41 1.41" />
                  <path d="m19.07 4.93-1.41 1.41" />
                  <path d="M9 18h6" />
                  <path d="M10 22h4" />
                  <path d="M15 9.5a3 3 0 0 0-6 0c0 1.3.6 2.3 1.5 2.8.6.3 1 1 1 1.7v1h2v-1c0-.7.4-1.4 1-1.7.9-.5 1.5-1.5 1.5-2.8z" />
                </svg>
              </div>
              <div className="space-y-1">
                <span className="text-[#C5A280] font-bold text-lg sm:text-xl block leading-none tracking-wide">01</span>
                <h3 className="text-xl sm:text-2xl font-bold text-white group-hover:text-[#E8D0BA] transition-colors tracking-tight">
                  Understand
                </h3>
                <p className="text-sand-200/80 text-xs sm:text-[13px] leading-relaxed font-normal">
                  We understand your lifestyle, requirements and budget.
                </p>
              </div>
            </div>

            {/* 02 — Plan */}
            <div className="bg-gradient-to-br from-[#0B3947]/95 via-[#072C38]/95 to-[#041F28] rounded-[22px] p-5 sm:p-6 border border-[#C5A280]/35 shadow-[0_12px_30px_rgba(2,15,20,0.5)] hover:border-[#C5A280]/80 hover:shadow-[0_16px_36px_rgba(197,162,128,0.18)] hover:-translate-y-1 transition-all duration-300 flex items-center gap-4 sm:gap-5 group cursor-pointer">
              <div className="w-16 h-16 sm:w-[68px] sm:h-[68px] rounded-full bg-gradient-to-br from-[#D8B490] via-[#C5A280] to-[#B08964] text-[#072B36] flex items-center justify-center shrink-0 shadow-md group-hover:scale-105 transition-transform duration-300">
                <svg className="w-8 h-8 stroke-[#072B36] fill-none stroke-[2] stroke-linecap-round stroke-linejoin-round" viewBox="0 0 24 24">
                  <rect x="3" y="4" width="14" height="16" rx="1.5" />
                  <path d="M7 8h6" />
                  <path d="M7 12h4" />
                  <path d="M7 16h6" />
                  <path d="M11 8v8" />
                  <path d="m14 18 7-7 2 2-7 7-3 1 1-3z" />
                </svg>
              </div>
              <div className="space-y-1">
                <span className="text-[#C5A280] font-bold text-lg sm:text-xl block leading-none tracking-wide">02</span>
                <h3 className="text-xl sm:text-2xl font-bold text-white group-hover:text-[#E8D0BA] transition-colors tracking-tight">
                  Plan
                </h3>
                <p className="text-sand-200/80 text-xs sm:text-[13px] leading-relaxed font-normal">
                  We study your space, measurements, layouts and functional requirements.
                </p>
              </div>
            </div>

            {/* 03 — Design */}
            <div className="bg-gradient-to-br from-[#0B3947]/95 via-[#072C38]/95 to-[#041F28] rounded-[22px] p-5 sm:p-6 border border-[#C5A280]/35 shadow-[0_12px_30px_rgba(2,15,20,0.5)] hover:border-[#C5A280]/80 hover:shadow-[0_16px_36px_rgba(197,162,128,0.18)] hover:-translate-y-1 transition-all duration-300 flex items-center gap-4 sm:gap-5 group cursor-pointer">
              <div className="w-16 h-16 sm:w-[68px] sm:h-[68px] rounded-full bg-gradient-to-br from-[#D8B490] via-[#C5A280] to-[#B08964] text-[#072B36] flex items-center justify-center shrink-0 shadow-md group-hover:scale-105 transition-transform duration-300">
                <svg className="w-8 h-8 stroke-[#072B36] fill-none stroke-[1.8] stroke-linecap-round stroke-linejoin-round" viewBox="0 0 24 24">
                  <path d="M3 19h18" />
                  <rect x="4" y="13" width="4" height="6" />
                  <rect x="10" y="13" width="4" height="6" />
                  <rect x="16" y="13" width="4" height="6" />
                  <path d="M4 13c0-4.4 3.6-8 8-8s8 3.6 8 8" />
                  <line x1="12" y1="5" x2="12" y2="13" />
                  <line x1="7.5" y1="7.5" x2="10" y2="13" />
                  <line x1="16.5" y1="7.5" x2="14" y2="13" />
                </svg>
              </div>
              <div className="space-y-1">
                <span className="text-[#C5A280] font-bold text-lg sm:text-xl block leading-none tracking-wide">03</span>
                <h3 className="text-xl sm:text-2xl font-bold text-white group-hover:text-[#E8D0BA] transition-colors tracking-tight">
                  Design
                </h3>
                <p className="text-sand-200/80 text-xs sm:text-[13px] leading-relaxed font-normal">
                  Our team develops concepts, layouts, material selections and visualisations.
                </p>
              </div>
            </div>

            {/* 04 — Finalise */}
            <div className="bg-gradient-to-br from-[#0B3947]/95 via-[#072C38]/95 to-[#041F28] rounded-[22px] p-5 sm:p-6 border border-[#C5A280]/35 shadow-[0_12px_30px_rgba(2,15,20,0.5)] hover:border-[#C5A280]/80 hover:shadow-[0_16px_36px_rgba(197,162,128,0.18)] hover:-translate-y-1 transition-all duration-300 flex items-center gap-4 sm:gap-5 group cursor-pointer">
              <div className="w-16 h-16 sm:w-[68px] sm:h-[68px] rounded-full bg-gradient-to-br from-[#D8B490] via-[#C5A280] to-[#B08964] text-[#072B36] flex items-center justify-center shrink-0 shadow-md group-hover:scale-105 transition-transform duration-300">
                <svg className="w-8 h-8 stroke-[#072B36] fill-none stroke-[2] stroke-linecap-round stroke-linejoin-round" viewBox="0 0 24 24">
                  <rect x="5" y="4" width="14" height="17" rx="2" />
                  <path d="M9 4a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v1H9V4z" />
                  <path d="m8.5 10 1 1 2.5-2.5" />
                  <line x1="14" y1="10" x2="16.5" y2="10" />
                  <path d="m8.5 14 1 1 2.5-2.5" />
                  <line x1="14" y1="14" x2="16.5" y2="14" />
                  <path d="m8.5 18 1 1 2.5-2.5" />
                  <line x1="14" y1="18" x2="16.5" y2="18" />
                </svg>
              </div>
              <div className="space-y-1">
                <span className="text-[#C5A280] font-bold text-lg sm:text-xl block leading-none tracking-wide">04</span>
                <h3 className="text-xl sm:text-2xl font-bold text-white group-hover:text-[#E8D0BA] transition-colors tracking-tight">
                  Finalise
                </h3>
                <p className="text-sand-200/80 text-xs sm:text-[13px] leading-relaxed font-normal">
                  You review and approve the design, materials and project scope.
                </p>
              </div>
            </div>

            {/* 05 — Execute */}
            <div className="bg-gradient-to-br from-[#0B3947]/95 via-[#072C38]/95 to-[#041F28] rounded-[22px] p-5 sm:p-6 border border-[#C5A280]/35 shadow-[0_12px_30px_rgba(2,15,20,0.5)] hover:border-[#C5A280]/80 hover:shadow-[0_16px_36px_rgba(197,162,128,0.18)] hover:-translate-y-1 transition-all duration-300 flex items-center gap-4 sm:gap-5 group cursor-pointer">
              <div className="w-16 h-16 sm:w-[68px] sm:h-[68px] rounded-full bg-gradient-to-br from-[#D8B490] via-[#C5A280] to-[#B08964] text-[#072B36] flex items-center justify-center shrink-0 shadow-md group-hover:scale-105 transition-transform duration-300">
                <svg className="w-8 h-8 stroke-[#072B36] fill-none stroke-[2] stroke-linecap-round stroke-linejoin-round" viewBox="0 0 24 24">
                  <path d="M3 17h18a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2z" />
                  <path d="M4 15c0-4.4 3.6-8 8-8s8 3.6 8 8" />
                  <path d="M10 7V5a2 2 0 0 1 2-2h0a2 2 0 0 1 2 2v2" />
                  <line x1="12" y1="7" x2="12" y2="15" />
                </svg>
              </div>
              <div className="space-y-1">
                <span className="text-[#C5A280] font-bold text-lg sm:text-xl block leading-none tracking-wide">05</span>
                <h3 className="text-xl sm:text-2xl font-bold text-white group-hover:text-[#E8D0BA] transition-colors tracking-tight">
                  Execute
                </h3>
                <p className="text-sand-200/80 text-xs sm:text-[13px] leading-relaxed font-normal">
                  Our execution team brings the approved design to life.
                </p>
              </div>
            </div>

            {/* 06 — Handover */}
            <div className="bg-gradient-to-br from-[#0B3947]/95 via-[#072C38]/95 to-[#041F28] rounded-[22px] p-5 sm:p-6 border border-[#C5A280]/35 shadow-[0_12px_30px_rgba(2,15,20,0.5)] hover:border-[#C5A280]/80 hover:shadow-[0_16px_36px_rgba(197,162,128,0.18)] hover:-translate-y-1 transition-all duration-300 flex items-center gap-4 sm:gap-5 group cursor-pointer">
              <div className="w-16 h-16 sm:w-[68px] sm:h-[68px] rounded-full bg-gradient-to-br from-[#D8B490] via-[#C5A280] to-[#B08964] text-[#072B36] flex items-center justify-center shrink-0 shadow-md group-hover:scale-105 transition-transform duration-300">
                <svg className="w-8 h-8 stroke-[#072B36] fill-none stroke-[2] stroke-linecap-round stroke-linejoin-round" viewBox="0 0 24 24">
                  <path d="M3 10.5 12 3l9 7.5" />
                  <path d="M5 9.5V20a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V9.5" />
                  <path d="M17 4v3" />
                  <path d="M10 21v-6a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v6" />
                </svg>
              </div>
              <div className="space-y-1">
                <span className="text-[#C5A280] font-bold text-lg sm:text-xl block leading-none tracking-wide">06</span>
                <h3 className="text-xl sm:text-2xl font-bold text-white group-hover:text-[#E8D0BA] transition-colors tracking-tight">
                  Handover
                </h3>
                <p className="text-sand-200/80 text-xs sm:text-[13px] leading-relaxed font-normal">
                  We complete the final detailing and prepare your space for you to move in.
                </p>
              </div>
            </div>

          </div>

          {/* Bottom Discover CTA with Horizontal Gold Accent Line (matching reference) */}
          <div className="mt-12 sm:mt-16 flex items-center gap-6">
            <button
              onClick={() => onNavigate('how-we-work')}
              className="inline-flex items-center gap-2.5 px-8 py-3.5 rounded-full bg-gradient-to-r from-[#D8B490] via-[#C5A280] to-[#B99474] hover:from-[#E2C3A3] hover:to-[#C5A280] text-[#072B36] font-bold text-sm sm:text-base shadow-lg hover:shadow-[0_8px_25px_rgba(197,162,128,0.4)] transition-all duration-300 group cursor-pointer shrink-0"
            >
              <span>Discover Our Process</span>
              <ArrowRight className="w-4 h-4 text-[#072B36] group-hover:translate-x-1.5 transition-transform duration-200" />
            </button>
            <div className="hidden sm:block flex-1 h-px bg-gradient-to-r from-[#C5A280]/60 via-[#C5A280]/20 to-transparent" />
          </div>

        </div>
      </section>


      {/* 4. FEATURED INTERIOR DESIGN PROJECTS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="space-y-3 max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-wider text-bronze-700 bg-sand-200 px-3.5 py-1 rounded-full">
              Our Portfolio
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-black text-teal-950 tracking-tight">
              Featured Interior Design Projects
            </h2>
            <p className="text-teal-900/80 text-base leading-relaxed">
              Explore our residential and commercial interior projects across Hyderabad. From contemporary apartments to personalised family homes, every DGLV project is designed with attention to space, detail and functionality.
            </p>
          </div>

          <button
            onClick={() => onNavigate('projects')}
            className="inline-flex items-center gap-2 text-sm font-bold text-teal-950 hover:text-bronze-600 shrink-0 group"
          >
            <span>View All Projects</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        {/* 3 Featured Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredProjects.map((project) => (
            <div
              key={project.id}
              onClick={() => onSelectProject(project)}
              className="bg-white rounded-3xl overflow-hidden border border-sand-300 shadow-soft hover:shadow-[0_24px_50px_-15px_rgba(8,46,59,0.18)] hover:-translate-y-2 transition-all duration-500 cursor-pointer flex flex-col group"
            >
              <div className="aspect-[4/3] w-full overflow-hidden relative image-sheen-container">
                <img
                  src={project.coverImage}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 group-hover:brightness-[1.03] transition-all duration-700 ease-out"
                />
                <div className="absolute top-3.5 left-3.5 z-10 bg-teal-900/85 backdrop-blur-md text-white text-[11px] font-semibold px-3 py-1 rounded-full border border-white/10 group-hover:bg-bronze-500 group-hover:text-teal-950 transition-colors duration-300">
                  {project.propertyType}
                </div>
                <div className="absolute bottom-3.5 right-3.5 z-10 bg-white/95 backdrop-blur-md text-teal-950 text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1 shadow-md">
                  <MapPin className="w-3 h-3 text-bronze-600" />
                  <span>{project.location}</span>
                </div>

                {/* Trendy Center Hover Reveal Pill */}
                <div className="absolute inset-0 bg-gradient-to-t from-teal-950/80 via-teal-950/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center p-4 z-10">
                  <span className="bg-white/95 backdrop-blur-md text-teal-950 text-xs font-bold px-4 py-2 rounded-full shadow-xl transform translate-y-3 group-hover:translate-y-0 transition-transform duration-300 flex items-center gap-2 border border-sand-200">
                    <Sparkles className="w-3.5 h-3.5 text-bronze-600 animate-spin" />
                    <span>View 7-Stage Story</span>
                  </span>
                </div>
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-bronze-700">
                    {project.style} • {project.area}
                  </span>
                  <h3 className="font-serif text-xl font-bold text-teal-950 group-hover:text-bronze-600 transition-colors duration-200">
                    {project.title}
                  </h3>
                  <p className="text-xs text-teal-800 line-clamp-2">
                    {project.tagline}
                  </p>
                </div>

                <div className="pt-3 border-t border-sand-200 flex items-center justify-between text-xs font-bold text-teal-950 group-hover:text-bronze-600">
                  <span className="flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-bronze-600" />
                    <span>Explore Project Story</span>
                  </span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
      
      {/* TRUST METRICS STRIP */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 sm:-mt-12 relative z-30">
        <div className="bg-white rounded-2xl sm:rounded-3xl border border-sand-300 shadow-elevated p-6 sm:p-8 grid grid-cols-2 lg:grid-cols-4 gap-6 text-center lg:text-left divide-y sm:divide-y-0 sm:divide-x divide-sand-200">
          <div className="pt-2 sm:pt-0 sm:px-4 space-y-1">
            <div className="font-serif text-3xl sm:text-4xl font-bold text-teal-950">150+</div>
            <div className="text-xs sm:text-sm font-semibold text-teal-900">Homes Handed Over</div>
            <div className="text-[11px] text-teal-700/80">Across Hyderabad & Secunderabad</div>
          </div>
          <div className="pt-4 sm:pt-0 sm:px-4 space-y-1">
            <div className="font-serif text-3xl sm:text-4xl font-bold text-teal-950">10-Year</div>
            <div className="text-xs sm:text-sm font-semibold text-teal-900">Material Warranty</div>
            <div className="text-[11px] text-teal-700/80">Certified BWP ply & German fittings</div>
          </div>
          <div className="pt-4 sm:pt-0 sm:px-4 space-y-1">
            <div className="font-serif text-3xl sm:text-4xl font-bold text-teal-950">45-Day</div>
            <div className="text-xs sm:text-sm font-semibold text-teal-900">Handover Promise</div>
            <div className="text-[11px] text-teal-700/80">Factory-built modular precision</div>
          </div>
          <div className="pt-4 sm:pt-0 sm:px-4 space-y-1">
            <div className="font-serif text-3xl sm:text-4xl font-bold text-teal-950">4.9 / 5★</div>
            <div className="text-xs sm:text-sm font-semibold text-teal-900">Hyderabad Client Rating</div>
            <div className="text-[11px] text-teal-700/80">Google verified homeowner reviews</div>
          </div>
        </div>
      </section>

      {/* 5. INTERACTIVE COST CALCULATOR SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <CostCalculator onOpenConsultation={onOpenConsultation} />
      </section>


      {/* 6. WHY CHOOSE DGLV INTERIOR DESIGN? */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-sand-100 rounded-3xl p-8 sm:p-12 lg:p-16 border border-sand-300 shadow-soft">
          
          <div className="text-center max-w-3xl mx-auto space-y-4 mb-14">
            <span className="text-xs font-bold uppercase tracking-wider text-bronze-700 bg-sand-200 px-3.5 py-1 rounded-full">
              The DGLV Standard
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-black text-teal-950 tracking-tight">
              Why Choose DGLV Interior Design?
            </h2>
            <p className="text-teal-900/80 text-sm sm:text-base">
              A commitment to excellence, clear communication, and personalized craftsmanship at every step of your project.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
            
            {/* Design Around You */}
            <div className="bg-white p-6 rounded-2xl border border-sand-200 shadow-xs space-y-3">
              <div className="w-10 h-10 rounded-xl bg-bronze-100 text-bronze-700 flex items-center justify-center">
                <Compass className="w-5 h-5" />
              </div>
              <h3 className="font-serif text-lg font-bold text-teal-950">
                Design Around You
              </h3>
              <p className="text-xs text-teal-800 leading-relaxed">
                Every project begins with understanding how you use your space.
              </p>
            </div>

            {/* Functional Planning */}
            <div className="bg-white p-6 rounded-2xl border border-sand-200 shadow-xs space-y-3">
              <div className="w-10 h-10 rounded-xl bg-bronze-100 text-bronze-700 flex items-center justify-center">
                <Ruler className="w-5 h-5" />
              </div>
              <h3 className="font-serif text-lg font-bold text-teal-950">
                Functional Planning
              </h3>
              <p className="text-xs text-teal-800 leading-relaxed">
                We focus on layouts, storage and usability—not just appearance.
              </p>
            </div>

            {/* Thoughtful Materials */}
            <div className="bg-white p-6 rounded-2xl border border-sand-200 shadow-xs space-y-3">
              <div className="w-10 h-10 rounded-xl bg-bronze-100 text-bronze-700 flex items-center justify-center">
                <Palette className="w-5 h-5" />
              </div>
              <h3 className="font-serif text-lg font-bold text-teal-950">
                Thoughtful Materials
              </h3>
              <p className="text-xs text-teal-800 leading-relaxed">
                We help you select finishes and materials that complement your design and requirements.
              </p>
            </div>

            {/* Complete Execution */}
            <div className="bg-white p-6 rounded-2xl border border-sand-200 shadow-xs space-y-3">
              <div className="w-10 h-10 rounded-xl bg-bronze-100 text-bronze-700 flex items-center justify-center">
                <Hammer className="w-5 h-5" />
              </div>
              <h3 className="font-serif text-lg font-bold text-teal-950">
                Complete Execution
              </h3>
              <p className="text-xs text-teal-800 leading-relaxed">
                Our approach brings design and execution together for a smoother experience.
              </p>
            </div>

            {/* Attention to Detail */}
            <div className="bg-white p-6 rounded-2xl border border-sand-200 shadow-xs space-y-3">
              <div className="w-10 h-10 rounded-xl bg-bronze-100 text-bronze-700 flex items-center justify-center">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h3 className="font-serif text-lg font-bold text-teal-950">
                Attention to Detail
              </h3>
              <p className="text-xs text-teal-800 leading-relaxed">
                From the overall layout to the smallest finishing detail, we believe every element matters.
              </p>
            </div>

          </div>

        </div>
      </section>


      {/* 7. OUR BRAND PARTNERS (SMOOTH INTERACTIVE SLIDER) */}
      <BrandPartnersSlider />


      {/* 8. CTA BANNER: LET'S CREATE A SPACE YOU'LL LOVE COMING HOME TO */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-teal-900 via-teal-850 to-teal-950 text-white rounded-3xl p-8 sm:p-12 lg:p-16 border border-teal-800 text-center space-y-6 shadow-2xl relative overflow-hidden">
          <div className="max-w-2xl mx-auto space-y-3">
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-black text-white">
              Let's Create a Space You'll Love Coming Home To
            </h2>
            <p className="text-sand-200 text-sm sm:text-base leading-relaxed">
              Planning a new home, renovation or interior upgrade in Hyderabad? Talk to the DGLV Interior Design team about your project.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
            <button
              onClick={onOpenConsultation}
              className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-bronze-500 hover:bg-bronze-400 text-teal-950 font-bold text-sm sm:text-base transition-all shadow-md hover:shadow-brand flex items-center justify-center gap-2"
            >
              <Calendar className="w-4 h-4" />
              <span>Book a Free Consultation</span>
            </button>

            <button
              onClick={() => onNavigate('contact')}
              className="w-full sm:w-auto px-8 py-3.5 rounded-full border border-sand-300/40 hover:border-white text-white font-semibold text-sm sm:text-base transition-colors flex items-center justify-center"
            >
              Contact DGLV
            </button>
          </div>
        </div>
      </section>

    </div>
  );
};
