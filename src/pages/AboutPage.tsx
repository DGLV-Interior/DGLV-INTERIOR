import React, { useState } from 'react';
import { PageId } from '../types';
import { PageHeader } from '../components/PageHeader';
import { 
  Sparkles, 
  Target, 
  Heart, 
  Layers, 
  CheckCircle2, 
  ArrowRight, 
  Compass, 
  ShieldCheck, 
  Building2, 
  Check 
} from 'lucide-react';

interface AboutPageProps {
  onNavigate: (page: PageId) => void;
  onOpenConsultation: () => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate, onOpenConsultation }) => {
  const [activePillar, setActivePillar] = useState<string | null>(null);

  const philosophyPillars = [
    {
      num: '01',
      title: 'Design With Purpose',
      lead: 'Every design decision should have a reason.',
      body: 'We consider the layout, natural light, storage, movement, materials, colours and functionality of a space before developing the final design.',
      icon: (
        <svg className="w-7 h-7 stroke-white fill-none stroke-[1.6]" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 3v2.5" />
          <circle cx="12" cy="7.5" r="2" />
          <path d="M10.5 9.2 5 21" />
          <path d="M13.5 9.2 19 21" />
          <path d="M7.5 15.5h9" />
          <circle cx="17.5" cy="18" r="1.5" />
        </svg>
      ),
    },
    {
      num: '02',
      title: 'Beauty Meets Function',
      lead: 'A beautiful home should also be comfortable and practical.',
      body: 'We balance aesthetics with usability to create spaces that are easy to live in and enjoyable to experience.',
      icon: (
        <svg className="w-7 h-7 stroke-white fill-none stroke-[1.6]" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round">
          <path d="M3 10.5 12 3l9 7.5" />
          <path d="M5 9.5V20a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V9.5" />
          <path d="M9.5 21v-6a1 1 0 0 1 1-1h3a1 1 0 0 1 1 1v6" />
        </svg>
      ),
    },
    {
      num: '03',
      title: 'Personalised Interiors',
      lead: 'No two families live the same way.',
      body: "That's why we develop interiors around your requirements, lifestyle, taste and available space rather than following a one-size-fits-all approach.",
      icon: (
        <svg className="w-7 h-7 stroke-white fill-none stroke-[1.6]" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round">
          <path d="M6 12V7.5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2V12" />
          <path d="M4 11a2 2 0 0 1 2 2v1h12v-1a2 2 0 1 1 4 0v4a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1v-4a2 2 0 0 1 2-2z" />
          <path d="M6 18v2" />
          <path d="M18 18v2" />
        </svg>
      ),
    },
    {
      num: '04',
      title: 'Details Make the Difference',
      lead: 'From material combinations and lighting to hardware and finishing.',
      body: 'Precise edge-banding, shadow grooves, warm colour temperatures, and invisible hardware hinges all combine to create enduring luxury.',
      icon: (
        <svg className="w-7 h-7 stroke-white fill-none stroke-[1.6]" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round">
          <path d="M6 3h12l4 6-10 12L2 9z" />
          <path d="M2 9h20" />
          <path d="M12 21 8.5 9 10 3" />
          <path d="M12 21 15.5 9 14 3" />
        </svg>
      ),
    },
  ];

  const whatWeDoList = [
    'Apartments',
    'Independent homes',
    'Villas',
    'Modular kitchens',
    'Bedrooms',
    'Living rooms',
    'Wardrobes',
    'Storage solutions',
    'False ceilings and lighting',
    'Office interiors',
    'Complete turnkey interiors',
  ];

  return (
    <div className="pb-20 space-y-20 sm:space-y-28 selection:bg-bronze-200 selection:text-teal-950">
      
      {/* 1. PAGE TITLE BACKGROUND HEADER */}
      <PageHeader
        badge="About DGLV Interior Design"
        title="Designing Spaces Around"
        highlightText="The Way You Live"
        italicSubtitle="Hyderabad’s Premier Design & Execution Studio"
        description="DGLV Interior Design is a Hyderabad-based interior design and execution company creating beautiful, functional and personalised spaces that look stunning and work effortlessly in everyday life."
        bgImage="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=2400&q=85"
      />

      {/* 2. HERO / INTRO */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <div className="lg:col-span-7 space-y-6">
            <span className="text-xs font-bold uppercase tracking-wider text-bronze-700 bg-sand-200 px-3.5 py-1 rounded-full">
              Our Perspective
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-black text-teal-950 leading-[1.15] tracking-tight">
              More Than Colours & Finishes. <br className="hidden sm:inline" />
              It's About Everyday Life.
            </h2>
            
            <div className="space-y-4 text-teal-900/80 text-base sm:text-lg leading-relaxed">
              <p>
                DGLV Interior Design is an interior design and execution company in Hyderabad focused on creating beautiful, functional and personalised spaces.
              </p>
              <p>
                We believe good interior design is not simply about choosing colours, furniture or finishes. It is about understanding people, their routines, their preferences and the way they want to experience their space.
              </p>
              <p>
                Our approach brings together creative design, practical planning and detailed execution to create interiors that look beautiful and work effortlessly in everyday life.
              </p>
            </div>

            <div className="pt-2">
              <button
                onClick={onOpenConsultation}
                className="px-8 py-3.5 rounded-full bg-teal-900 hover:bg-bronze-500 hover:text-teal-950 text-white font-semibold text-sm transition-all shadow-md hover:shadow-brand flex items-center gap-2 cursor-pointer"
              >
                <span>Talk to Our Designers</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 relative group">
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


      {/* 2. OUR DESIGN PHILOSOPHY (SPLIT-SCREEN EDITORIAL LAYOUT MATCHING REFERENCE) */}
      <section className="w-full overflow-hidden border-y border-sand-300/80 bg-[#F3ECE4]">
        <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[600px]">
          
          {/* Left Panel: Deep Slate-Teal Architectural Visual + Header Copy (5.5 / 6 cols) */}
          <div className="lg:col-span-6 relative bg-[#0B2230] text-white flex flex-col justify-start overflow-hidden min-h-[440px] sm:min-h-[520px] lg:min-h-[640px]">
            {/* Background Interior Image */}
            <img
              src="https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1400&q=85"
              alt="DGLV Bespoke Interior Lounge & Marble Coffee Table"
              className="absolute inset-0 w-full h-full object-cover object-bottom scale-105 brightness-95"
            />

            {/* Deep Midnight Teal Top & Left Gradients so top-left text is ultra legible while furniture shines below */}
            <div className="absolute inset-0 bg-gradient-to-b from-[#0C212E] via-[#0C212E]/75 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#0C212E]/90 via-[#0C212E]/45 to-transparent" />

            {/* Left Editorial Content aligned cleanly */}
            <div className="relative z-10 px-6 sm:px-12 lg:px-14 xl:px-20 pt-12 sm:pt-16 lg:pt-20 pb-32 max-w-xl lg:ml-auto lg:mr-6 space-y-5">
              {/* Thin bronze accent rule above label */}
              <div className="w-8 h-px bg-[#D8B490]" />

              <span className="block text-[11px] sm:text-xs font-semibold uppercase tracking-[0.24em] text-[#D8B490]">
                Our Principles
              </span>

              <h2 className="font-serif text-4xl sm:text-5xl lg:text-[54px] font-black text-white leading-[1.06] tracking-tight drop-shadow-sm">
                Our Design
                <br />
                Philosophy
              </h2>

              <p className="text-sand-100/90 text-sm sm:text-base leading-relaxed max-w-md font-light">
                Every home we design is guided by four enduring pillars that balance beauty, ergonomics, individuality, and technical precision.
              </p>

              {/* Short horizontal bronze bar beneath copy */}
              <div className="pt-1">
                <div className="w-14 h-[2px] bg-[#D8B490] rounded-full" />
              </div>
            </div>
          </div>

          {/* Right Panel: Warm Cream Backdrop + 4 Pill Cards Stack (6 cols) */}
          <div className="lg:col-span-6 bg-[#F3ECE4] px-4 sm:px-8 lg:px-12 xl:px-16 py-10 sm:py-14 lg:py-16 flex flex-col justify-center">
            <div className="space-y-4 sm:space-y-5 max-w-xl mx-auto lg:mx-0 w-full">
              {philosophyPillars.map((pillar) => {
                const isExpanded = activePillar === pillar.num;
                return (
                  <div
                    key={pillar.num}
                    onClick={() => setActivePillar(isExpanded ? null : pillar.num)}
                    className="bg-white/95 hover:bg-white rounded-[32px] sm:rounded-[48px] p-3.5 sm:p-4 sm:pr-8 border border-white hover:border-bronze-300/80 shadow-[0_8px_28px_-8px_rgba(8,46,59,0.08)] hover:shadow-[0_16px_36px_-10px_rgba(8,46,59,0.14)] hover:translate-x-1 transition-all duration-300 flex items-center gap-4 sm:gap-5 group cursor-pointer"
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setActivePillar(isExpanded ? null : pillar.num);
                      }
                    }}
                  >
                    {/* Dark Circular Icon Badge */}
                    <div className="w-14 h-14 sm:w-[68px] sm:h-[68px] rounded-full bg-[#0D212D] group-hover:bg-teal-900 text-white flex items-center justify-center shrink-0 shadow-md transition-transform duration-300 group-hover:scale-105">
                      {pillar.icon}
                    </div>

                    {/* Text Content */}
                    <div className="flex-1 min-w-0 py-0.5">
                      <span className="block font-sans text-xs sm:text-sm font-semibold text-[#B99474] leading-none mb-1">
                        {pillar.num}
                      </span>
                      <h3 className="font-serif text-lg sm:text-[21px] font-bold text-[#082E3B] leading-snug group-hover:text-bronze-700 transition-colors">
                        {pillar.title}
                      </h3>
                      <p className="text-teal-900/75 text-xs sm:text-[13px] leading-relaxed mt-0.5">
                        {pillar.lead}
                      </p>
                      {isExpanded && (
                        <p className="text-teal-800/90 text-xs leading-relaxed mt-2 pt-2 border-t border-sand-200 animate-in fade-in duration-200">
                          {pillar.body}
                        </p>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

        </div>
      </section>


      {/* 3. WHAT WE DO */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          
          <div className="lg:col-span-5 space-y-4">
            <span className="text-xs font-bold uppercase tracking-wider text-bronze-700 bg-sand-200 px-3.5 py-1 rounded-full">
              Full Spectrum
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-black text-teal-950 tracking-tight">
              What We Do
            </h2>
            <p className="text-teal-900/80 text-base leading-relaxed">
              DGLV provides comprehensive, end-to-end interior design and execution across residential and commercial sectors in Hyderabad.
            </p>
          </div>

          <div className="lg:col-span-7">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {whatWeDoList.map((item, idx) => (
                <div
                  key={idx}
                  className="bg-white p-4 rounded-2xl border border-sand-300 shadow-xs flex items-center gap-3"
                >
                  <div className="w-7 h-7 rounded-full bg-bronze-100 text-bronze-700 flex items-center justify-center shrink-0">
                    <Check className="w-4 h-4" />
                  </div>
                  <span className="font-semibold text-sm text-teal-950">
                    {item}
                  </span>
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>


      {/* 4. OUR GOAL & MISSION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-teal-950 text-white rounded-3xl p-8 sm:p-14 lg:p-16 border border-teal-850 shadow-2xl relative overflow-hidden">
          <div className="max-w-3xl space-y-6">
            <span className="text-xs font-bold uppercase tracking-wider text-bronze-300 bg-teal-900 px-3.5 py-1 rounded-full border border-bronze-400/20">
              Our Vision
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-black text-white">
              Our Goal
            </h2>
            <p className="font-serif italic text-xl sm:text-2xl text-bronze-300">
              Our goal is simple: To make the interior design journey easier, clearer and more enjoyable for our clients.
            </p>
            <p className="text-sand-200 text-sm sm:text-base leading-relaxed">
              From the first conversation to the final handover, we aim to create a process where design decisions are understood, expectations are clear and the finished space reflects the original vision.
            </p>
          </div>
        </div>
      </section>


      {/* 5. CTA: LET'S DESIGN YOUR SPACE */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="bg-sand-100 rounded-3xl p-8 sm:p-12 border border-sand-300 shadow-soft max-w-4xl mx-auto space-y-6">
          <h2 className="font-serif text-3xl sm:text-4xl font-black text-teal-950">
            Let's Design Your Space
          </h2>
          <p className="text-teal-900/80 text-base max-w-xl mx-auto">
            Have a home or commercial project in Hyderabad? Tell us about your space, requirements and ideas.
          </p>
          <button
            onClick={onOpenConsultation}
            className="px-8 py-3.5 rounded-full bg-bronze-500 hover:bg-bronze-400 text-teal-950 font-bold text-sm shadow-md hover:shadow-brand transition-all inline-flex items-center gap-2"
          >
            <span>Talk to Our Designers</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>

    </div>
  );
};
