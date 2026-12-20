import React, { useState } from 'react';
import { PageId, ServiceDetail } from '../types';
import { SERVICES_DATA } from '../data/mockData';
import { PageHeader } from '../components/PageHeader';
import { 
  ArrowRight, 
  Check, 
  Sparkles, 
  Calendar, 
  CheckCircle2, 
  Layers, 
  HelpCircle,
  ChevronDown,
  Building,
  Home as HomeIcon,
  Utensils,
  Archive,
  Sofa,
  Bed,
  Sun,
  ShieldCheck
} from 'lucide-react';

interface ServicesPageProps {
  onNavigate: (page: PageId) => void;
  onOpenConsultation: () => void;
  onSelectServiceRequirement?: (requirement: string) => void;
}

export const ServicesPage: React.FC<ServicesPageProps> = ({
  onNavigate,
  onOpenConsultation,
  onSelectServiceRequirement,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = ['All', 'Residential', 'Kitchens', 'Storage', 'Living', 'Bedrooms', 'Commercial', 'Architectural', 'End-to-End'];

  const filteredServices = selectedCategory === 'All'
    ? SERVICES_DATA
    : SERVICES_DATA.filter(s => s.category === selectedCategory);

  const handleBookWithService = (serviceTitle: string) => {
    if (onSelectServiceRequirement) {
      onSelectServiceRequirement(serviceTitle);
    }
    onOpenConsultation();
  };

  return (
    <div className="pb-20 space-y-16 sm:space-y-24 selection:bg-bronze-200 selection:text-teal-950">
      
      {/* 1. PAGE TITLE BACKGROUND HEADER */}
      <PageHeader
        badge="Interior Design Services in Hyderabad"
        title="Complete Interior Solutions for"
        highlightText="Modern Homes & Workspaces"
        italicSubtitle="Turnkey Excellence • Modular Kitchens • Bespoke Storage"
        description="At DGLV Interior Design, we offer complete interior design and execution solutions for apartments, villas, and commercial spaces across Hyderabad. Planned around your lifestyle, aesthetics, and functional requirements."
        bgImage="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=2400&q=85"
      >
        {/* Category Pills embedded in the Page Title Banner */}
        <div className="flex flex-wrap items-center justify-center gap-2 pt-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-full text-xs font-bold transition-all cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-bronze-500 text-teal-950 shadow-md'
                  : 'bg-white/10 text-sand-200 hover:bg-white/20 hover:text-white border border-white/20 backdrop-blur-md'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </PageHeader>


      {/* 2. SERVICES DETAILED CARDS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {filteredServices.map((service, index) => {
          const isReversed = index % 2 !== 0;
          return (
            <div
              key={service.id}
              id={service.id}
              className="bg-white rounded-3xl p-6 sm:p-10 border border-sand-300 shadow-soft hover:shadow-elevated transition-all"
            >
              <div className={`grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center ${isReversed ? 'lg:flex-row-reverse' : ''}`}>
                
                {/* Image Column (5 cols) */}
                <div className={`lg:col-span-5 ${isReversed ? 'lg:order-2' : ''}`}>
                  <div className="relative rounded-2xl overflow-hidden aspect-[4/3] shadow-md group image-sheen-container border border-sand-300">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110 group-hover:rotate-[0.5deg]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-teal-950/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                    
                    {service.badge && (
                      <span className="absolute top-4 left-4 bg-teal-900/90 backdrop-blur-md text-white text-xs font-bold px-3 py-1 rounded-full border border-white/10 shadow-sm z-10">
                        {service.badge}
                      </span>
                    )}

                    {/* Trendy Floating Hover Pill */}
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 pointer-events-none z-10">
                      <span className="px-4 py-2 rounded-full bg-white/95 backdrop-blur-md text-teal-950 text-xs font-bold shadow-lg transform translate-y-3 group-hover:translate-y-0 transition-transform duration-300 flex items-center gap-1.5 border border-bronze-300">
                        <span>Explore Spec</span>
                        <ArrowRight className="w-3.5 h-3.5 text-bronze-600" />
                      </span>
                    </div>
                  </div>
                </div>

                {/* Details Column (7 cols) */}
                <div className={`lg:col-span-7 space-y-5 ${isReversed ? 'lg:order-1' : ''}`}>
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-bronze-700 block mb-1">
                      {service.category} Solution
                    </span>
                    <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-black text-teal-950">
                      {service.title}
                    </h2>
                  </div>

                  <p className="text-teal-900/85 text-sm sm:text-base leading-relaxed">
                    {service.shortDesc}
                  </p>
                  <p className="text-teal-800 text-xs sm:text-sm leading-relaxed">
                    {service.fullDesc}
                  </p>

                  {/* Bullet points grid */}
                  <div className="pt-2">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-teal-950 mb-3">
                      Key Inclusions & Options:
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {service.bulletItems.map((item, idx) => (
                        <div key={idx} className="flex items-center gap-2 text-xs sm:text-sm text-teal-900">
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Action Row */}
                  <div className="pt-4 flex flex-wrap items-center gap-3">
                    <button
                      onClick={() => handleBookWithService(service.title)}
                      className="px-6 py-2.5 rounded-full bg-teal-900 hover:bg-bronze-500 hover:text-teal-950 text-white font-semibold text-xs sm:text-sm transition-all shadow-sm flex items-center gap-2"
                    >
                      <span>{service.linkText || 'Book Consultation'}</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => onNavigate('gallery')}
                      className="px-5 py-2.5 rounded-full border border-sand-400 text-teal-900 hover:bg-sand-100 font-medium text-xs sm:text-sm transition-colors"
                    >
                      View Real Photos
                    </button>
                  </div>
                </div>

              </div>
            </div>
          );
        })}
      </section>


      {/* 3. NEED HELP CHOOSING THE RIGHT INTERIOR SOLUTION? */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-teal-900 via-teal-850 to-teal-950 text-white rounded-3xl p-8 sm:p-12 lg:p-16 border border-teal-800 shadow-2xl text-center space-y-6">
          <div className="max-w-2xl mx-auto space-y-3">
            <span className="text-xs font-bold uppercase tracking-wider text-bronze-300 bg-teal-900 px-3.5 py-1 rounded-full border border-bronze-400/20">
              Personalized Guidance
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-black text-white">
              Need Help Choosing the Right Interior Solution?
            </h2>
            <p className="text-sand-200 text-sm sm:text-base leading-relaxed">
              Tell us about your home or workspace and our team can help you identify the right approach.
            </p>
          </div>

          <div className="pt-2">
            <button
              onClick={onOpenConsultation}
              className="px-8 py-3.5 rounded-full bg-bronze-500 hover:bg-bronze-400 text-teal-950 font-bold text-sm sm:text-base transition-all shadow-md hover:shadow-brand inline-flex items-center gap-2"
            >
              <Calendar className="w-4 h-4" />
              <span>Book a Consultation</span>
            </button>
          </div>
        </div>
      </section>

    </div>
  );
};
