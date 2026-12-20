import React, { useState } from 'react';
import { PageId } from '../types';
import { WORK_PROCESS_STEPS } from '../data/mockData';
import { PageHeader } from '../components/PageHeader';
import { 
  ArrowRight, 
  ArrowLeft,
  Calendar, 
  CheckCircle2, 
  MessageSquare,
  Ruler,
  Layout,
  Palette,
  CheckSquare,
  Hammer,
  Key,
  ShieldCheck,
  Clock,
  Sparkles,
  Award,
  Phone,
  Eye,
  List
} from 'lucide-react';

interface HowWeWorkPageProps {
  onNavigate: (page: PageId) => void;
  onOpenConsultation: () => void;
}

export const HowWeWorkPage: React.FC<HowWeWorkPageProps> = ({
  onNavigate,
  onOpenConsultation,
}) => {
  // Active step index (0 to 6)
  const [activeStep, setActiveStep] = useState<number>(0);
  // View mode: 'interactive' (one step at a time with stepper) or 'list' (all 7 steps scannable)
  const [viewMode, setViewMode] = useState<'interactive' | 'list'>('interactive');

  const iconMap: Record<string, any> = {
    MessageSquare,
    Ruler,
    Layout,
    Palette,
    CheckSquare,
    Hammer,
    Key,
  };

  const current = WORK_PROCESS_STEPS[activeStep];
  const CurrentIcon = iconMap[current.icon] || MessageSquare;

  return (
    <div className="pb-20 space-y-14 sm:space-y-20 selection:bg-bronze-200 selection:text-teal-950">
      
      {/* 1. PAGE TITLE BACKGROUND HEADER */}
      <PageHeader
        badge="The DGLV 7-Stage Process"
        title="How We Work:"
        highlightText="From Idea to Move-In"
        italicSubtitle="From Your Idea to Your Finished Space"
        description="Interior design shouldn’t feel complicated. We follow a clear, structured 7-step process so you always know what’s happening, what’s next, and when you can move into your home."
        bgImage="https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=2400&q=85"
      >
        {/* View Mode Toggle: Interactive vs List */}
        <div className="pt-2 flex items-center justify-center">
          <div className="bg-white/10 backdrop-blur-md p-1 rounded-full inline-flex items-center gap-1 border border-white/20">
            <button
              onClick={() => setViewMode('interactive')}
              className={`flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                viewMode === 'interactive'
                  ? 'bg-bronze-500 text-teal-950 shadow-sm'
                  : 'text-sand-200 hover:text-white'
              }`}
            >
              <Eye className="w-3.5 h-3.5" />
              <span>Step-by-Step Guide</span>
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                viewMode === 'list'
                  ? 'bg-bronze-500 text-teal-950 shadow-sm'
                  : 'text-sand-200 hover:text-white'
              }`}
            >
              <List className="w-3.5 h-3.5" />
              <span>View All 7 Steps</span>
            </button>
          </div>
        </div>
      </PageHeader>


      {/* 2. MAIN PROCESS DISPLAY */}
      {viewMode === 'interactive' ? (
        /* INTERACTIVE STEPPER VIEW: Super clean, intuitive, bite-sized */
        <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          
          {/* Horizontal Step Tabs / Navigation */}
          <div className="bg-white rounded-2xl sm:rounded-3xl p-3 sm:p-4 border border-sand-300 shadow-soft overflow-x-auto">
            <div className="flex items-center justify-between min-w-[620px] sm:min-w-0 gap-1.5">
              {WORK_PROCESS_STEPS.map((s, idx) => {
                const isActive = activeStep === idx;
                const isPassed = activeStep > idx;
                return (
                  <button
                    key={s.step}
                    onClick={() => setActiveStep(idx)}
                    className={`flex-1 py-2.5 px-2 rounded-xl text-center transition-all cursor-pointer relative group ${
                      isActive
                        ? 'bg-teal-900 text-white shadow-md'
                        : isPassed
                        ? 'bg-sand-100 text-teal-950 hover:bg-sand-200'
                        : 'bg-transparent text-teal-800 hover:bg-sand-100'
                    }`}
                  >
                    <div className="flex flex-col items-center gap-0.5">
                      <span className={`text-[10px] font-bold tracking-wider uppercase ${
                        isActive ? 'text-bronze-300' : 'text-teal-600'
                      }`}>
                        Step {s.step}
                      </span>
                      <span className="text-xs font-bold truncate max-w-[95px] block">
                        {s.title.split('&')[0]}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Active Step Spotlight Card */}
          <div className="bg-white rounded-3xl overflow-hidden border border-sand-300 shadow-elevated">
            <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
              
              {/* Photo Side (5 cols) */}
              <div className="lg:col-span-5 relative min-h-[260px] sm:min-h-[340px] lg:min-h-full">
                <img
                  src={current.image}
                  alt={current.title}
                  key={current.image}
                  className="w-full h-full object-cover animate-in fade-in duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-teal-950/80 via-teal-950/20 to-transparent flex flex-col justify-end p-6 text-white">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-bronze-300">
                    Step {current.step} of 07
                  </span>
                  <h3 className="font-serif text-xl sm:text-2xl font-bold">
                    {current.title}
                  </h3>
                  <span className="text-xs text-sand-200 mt-1">
                    Timeline: {current.timeline}
                  </span>
                </div>
              </div>

              {/* Information Side (7 cols) */}
              <div className="lg:col-span-7 p-6 sm:p-10 flex flex-col justify-between space-y-6">
                
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold uppercase tracking-wider text-bronze-700 bg-sand-200 px-3 py-1 rounded-full">
                      Stage {current.step} • {current.phase}
                    </span>
                    <span className="text-xs font-semibold text-teal-800 bg-sand-100 px-2.5 py-1 rounded-lg border border-sand-200">
                      Approx. {current.timeline}
                    </span>
                  </div>

                  <h2 className="font-serif text-2xl sm:text-3xl font-black text-teal-950">
                    {current.title}
                  </h2>

                  <p className="font-serif italic text-bronze-600 text-sm sm:text-base">
                    "{current.tagline}"
                  </p>

                  <p className="text-teal-900/85 text-sm sm:text-base leading-relaxed">
                    {current.shortDesc}
                  </p>

                  <p className="text-teal-800 text-xs sm:text-sm leading-relaxed">
                    {current.details}
                  </p>

                  {/* Clean Deliverables Row */}
                  <div className="pt-3 border-t border-sand-200">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-teal-950 block mb-2">
                      What You Receive In This Step:
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {current.deliverables.map((item, i) => (
                        <div key={i} className="flex items-center gap-2 text-xs sm:text-sm text-teal-900 bg-sand-100/70 px-3 py-2 rounded-xl border border-sand-200">
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                          <span className="font-medium">{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Step Controls (Prev / Next) */}
                <div className="pt-6 border-t border-sand-200 flex items-center justify-between gap-4">
                  <button
                    onClick={() => setActiveStep(prev => Math.max(0, prev - 1))}
                    disabled={activeStep === 0}
                    className={`flex items-center gap-1.5 px-4 py-2.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                      activeStep === 0
                        ? 'opacity-35 cursor-not-allowed text-teal-400 bg-sand-100'
                        : 'bg-sand-100 hover:bg-sand-200 text-teal-900 border border-sand-300'
                    }`}
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    <span>Previous</span>
                  </button>

                  <span className="text-xs font-bold text-teal-800">
                    {activeStep + 1} / {WORK_PROCESS_STEPS.length}
                  </span>

                  {activeStep < WORK_PROCESS_STEPS.length - 1 ? (
                    <button
                      onClick={() => setActiveStep(prev => Math.min(WORK_PROCESS_STEPS.length - 1, prev + 1))}
                      className="flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-teal-900 hover:bg-bronze-500 hover:text-teal-950 text-white text-xs font-bold transition-all shadow-xs cursor-pointer"
                    >
                      <span>Next Step</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  ) : (
                    <button
                      onClick={onOpenConsultation}
                      className="flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-bronze-500 hover:bg-bronze-400 text-teal-950 text-xs font-bold transition-all shadow-xs cursor-pointer"
                    >
                      <Calendar className="w-3.5 h-3.5" />
                      <span>Start Your Project</span>
                    </button>
                  )}
                </div>

              </div>

            </div>
          </div>

        </section>
      ) : (
        /* SCANNABLE LIST VIEW: Clean vertical timeline with zero clutter */
        <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          {WORK_PROCESS_STEPS.map((step) => {
            const IconComp = iconMap[step.icon] || MessageSquare;
            return (
              <div
                key={step.step}
                className="bg-white rounded-3xl p-6 sm:p-8 border border-sand-300 shadow-soft hover:shadow-elevated transition-all flex flex-col md:flex-row gap-6 md:gap-8 items-start group"
              >
                {/* Step Circle */}
                <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-teal-900 group-hover:bg-bronze-500 text-white group-hover:text-teal-950 flex flex-col items-center justify-center shrink-0 shadow-md transition-all duration-300 border-2 border-white">
                  <span className="text-[10px] font-bold uppercase opacity-75">Step</span>
                  <span className="font-serif text-xl sm:text-2xl font-bold">{step.step}</span>
                </div>

                {/* Details */}
                <div className="flex-1 space-y-3">
                  <div className="flex items-center justify-between flex-wrap gap-2">
                    <div>
                      <span className="text-[11px] font-bold uppercase tracking-wider text-bronze-700 block">
                        {step.timeline}
                      </span>
                      <h3 className="font-serif text-xl sm:text-2xl font-bold text-teal-950 group-hover:text-bronze-600 transition-colors">
                        {step.title}
                      </h3>
                    </div>
                    <div className="w-8 h-8 rounded-full bg-sand-100 text-teal-800 flex items-center justify-center">
                      <IconComp className="w-4 h-4" />
                    </div>
                  </div>

                  <p className="text-teal-900 text-sm leading-relaxed font-medium">
                    {step.shortDesc}
                  </p>

                  <p className="text-teal-800 text-xs sm:text-sm leading-relaxed">
                    {step.details}
                  </p>

                  {/* Clean Deliverables */}
                  <div className="flex flex-wrap gap-2 pt-1">
                    {step.deliverables.map((d, i) => (
                      <span
                        key={i}
                        className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-sand-100 text-teal-900 text-xs font-medium border border-sand-200"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                        <span>{d}</span>
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </section>
      )}


      {/* 3. WHY OUR PROCESS IS EASY (4 SIMPLE PILLARS) */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-sand-100 rounded-3xl p-8 sm:p-12 border border-sand-300 shadow-soft space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-black text-teal-950">
              Why Working With DGLV Is Stress-Free
            </h2>
            <p className="text-teal-900/80 text-xs sm:text-sm">
              We've designed our entire workflow around clarity, communication, and certainty.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            
            {/* 1. Fixed Budget */}
            <div className="bg-white rounded-2xl p-6 border border-sand-300 shadow-2xs space-y-3">
              <div className="w-10 h-10 rounded-xl bg-bronze-100 text-bronze-700 flex items-center justify-center">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h3 className="font-serif text-lg font-bold text-teal-950">
                100% Fixed BOQ
              </h3>
              <p className="text-xs text-teal-800 leading-relaxed">
                Every line item is frozen before work begins. No surprise invoices or unexpected cost creep.
              </p>
            </div>

            {/* 2. On-Time Delivery */}
            <div className="bg-white rounded-2xl p-6 border border-sand-300 shadow-2xs space-y-3">
              <div className="w-10 h-10 rounded-xl bg-bronze-100 text-bronze-700 flex items-center justify-center">
                <Clock className="w-5 h-5" />
              </div>
              <h3 className="font-serif text-lg font-bold text-teal-950">
                45–60 Day Handover
              </h3>
              <p className="text-xs text-teal-800 leading-relaxed">
                Structured scheduling and parallel factory modular manufacturing ensure on-time completion.
              </p>
            </div>

            {/* 3. Weekly Updates */}
            <div className="bg-white rounded-2xl p-6 border border-sand-300 shadow-2xs space-y-3">
              <div className="w-10 h-10 rounded-xl bg-bronze-100 text-bronze-700 flex items-center justify-center">
                <MessageSquare className="w-5 h-5" />
              </div>
              <h3 className="font-serif text-lg font-bold text-teal-950">
                Weekly Photo Logs
              </h3>
              <p className="text-xs text-teal-800 leading-relaxed">
                Your dedicated project manager sends weekly photo & video progress updates via WhatsApp.
              </p>
            </div>

            {/* 4. 10-Year Warranty */}
            <div className="bg-white rounded-2xl p-6 border border-sand-300 shadow-2xs space-y-3">
              <div className="w-10 h-10 rounded-xl bg-bronze-100 text-bronze-700 flex items-center justify-center">
                <Award className="w-5 h-5" />
              </div>
              <h3 className="font-serif text-lg font-bold text-teal-950">
                10-Year Warranty
              </h3>
              <p className="text-xs text-teal-800 leading-relaxed">
                Long-term peace of mind with genuine factory materials and ongoing maintenance support.
              </p>
            </div>

          </div>
        </div>
      </section>


      {/* 4. SIMPLE, INVITING CTA */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="bg-teal-950 text-white rounded-3xl p-8 sm:p-12 border border-teal-850 shadow-xl space-y-6">
          <div className="max-w-xl mx-auto space-y-3">
            <span className="text-xs font-bold uppercase tracking-wider text-bronze-300 bg-teal-900 px-3 py-1 rounded-full border border-bronze-400/20">
              Start with Step 01
            </span>
            <h2 className="font-serif text-2xl sm:text-4xl font-black text-white">
              Ready to Start Your Home Interior?
            </h2>
            <p className="text-sand-200 text-xs sm:text-sm leading-relaxed">
              Book a free, no-obligation consultation with our design team in Hyderabad. We’ll review your floor plan, discuss your ideas, and outline a clear design roadmap.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
            <button
              onClick={onOpenConsultation}
              className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-bronze-500 hover:bg-bronze-400 text-teal-950 font-bold text-sm transition-all shadow-md hover:shadow-brand flex items-center justify-center gap-2 cursor-pointer"
            >
              <Calendar className="w-4 h-4" />
              <span>Book a Free Consultation</span>
            </button>

            <a
              href="tel:+919121056789"
              className="w-full sm:w-auto px-7 py-3.5 rounded-full bg-white/10 hover:bg-white/20 text-white border border-white/20 font-semibold text-sm transition-colors flex items-center justify-center gap-2"
            >
              <Phone className="w-4 h-4 text-bronze-300" />
              <span>Call +91 91210 56789</span>
            </a>
          </div>
        </div>
      </section>

    </div>
  );
};
