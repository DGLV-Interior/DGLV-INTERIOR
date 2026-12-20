import React, { useState } from 'react';
import { MapPin, CheckCircle2 } from 'lucide-react';
import { PageId } from '../types';

interface FooterDirectoryProps {
  onOpenConsultation: (prefill?: string) => void;
  onNavigate: (page: PageId) => void;
}

export const FooterDirectory: React.FC<FooterDirectoryProps> = ({
  onOpenConsultation,
  onNavigate,
}) => {
  const [activeTab, setActiveTab] = useState<string>('Hyderabad & Local Studio');

  const tabs = [
    {
      id: 'Hyderabad & Local Studio',
      label: 'Hyderabad & Local Studio',
      targetPage: 'contact' as PageId,
      pills: [
        'Interior Designers in Hyderabad',
        'Top Interior Designers in Hyderabad',
        'Best Interior Design near me',
        'Interior Design Company',
        'Interior Designers Near Me',
        'Best Interior Designers',
        'DGLV Interior',
        'DGLV Interior Designs',
        'DGLV interiors BHEL',
        'DGLV Interiors Hyderabad',
        'Interior Design Studio',
        'Turnkey Interior Design Services',
        'Interior Design and Execution Services',
        'Complete Home Interior Design',
        'Full Home Interior Design',
        'Custom Interior Design',
        'Affordable Interior Design',
        'Premium Interior Design',
        'Interior Design Consultation',
        'Interior Design and Renovation',
      ],
    },
    {
      id: 'Living Room & Hall Design',
      label: 'Living Room & Hall Design',
      targetPage: 'services' as PageId,
      pills: [
        'Modern Living Room Interiors',
        'Luxury Hall Interior Design',
        'False Ceiling & Cove Lighting',
        'Floating TV Unit Designs',
        'Custom Pooja Mandir & Foyer',
        'Italian Marble Flooring Hyderabad',
        'Acoustic Wooden Wall Panelling',
        'Living & Dining Partition Ideas',
        'Architectural Magnetic Track Lights',
        'Modern Crockery Unit Design',
        'Living Room Furniture Hyderabad',
        'Contemporary Hall False Ceilings',
        'Living Room Interior Designers BHEL',
        'Statement Wall Treatments Hyderabad',
      ],
    },
    {
      id: 'Bedrooms & Wardrobes',
      label: 'Bedrooms & Wardrobes',
      targetPage: 'services' as PageId,
      pills: [
        'Master Bedroom Interiors Hyderabad',
        'Custom Walk-in Wardrobe Design',
        'Fluted Glass Sliding Wardrobes',
        'Floor to Ceiling Hinged Wardrobes',
        'Upholstered Headboard Wall Design',
        'Kids Bedroom & Study Units',
        'Dressing Table & Vanity Mirrors',
        'Lofts & Overhead Storage Solutions',
        'Sensor LED Wardrobe Lighting',
        'Minimalist Bedroom Aesthetics',
        'Ergonomic Guest Bedrooms',
        'Acoustic Soundproof Bedroom Design',
        'Wardrobe Designers in Hyderabad',
      ],
    },
    {
      id: 'Modular Kitchens',
      label: 'Modular Kitchens',
      targetPage: 'services' as PageId,
      pills: [
        'German Modular Kitchens Hyderabad',
        'L-Shaped Modular Kitchen',
        'U-Shaped Kitchen Layouts',
        'Parallel Island Kitchen Design',
        'Acrylic & PU Matte Shutters',
        'Hafele & Blum Soft-Close Fittings',
        'Waterproof Marine Ply Carcass',
        'Quartz & Granite Countertops',
        'Built-in Microwave & Chimney Kitchens',
        'Tall Pantry & Pull-Out Storage',
        'Breakfast Counter & Bar Units',
        'Modular Kitchen Showroom Near Me',
        'Modular Kitchens Hyderabad BHEL',
      ],
    },
    {
      id: 'Interior Design Styles',
      label: 'Interior Design Styles',
      targetPage: 'gallery' as PageId,
      pills: [
        'Modern Luxury Interior Design',
        'Contemporary Minimalist Style',
        'Warm & Natural Scandinavian',
        'Japandi Zen Aesthetics Hyderabad',
        'Biophilic & Eco-Friendly Living',
        'Industrial Chic Office Spaces',
        'Neo-Classical Villa Interiors',
        'Luxury Penthouse Interiors Kokapet',
        'Independent Duplex Villa Interiors',
        'High-Rise 3BHK Apartment Interiors',
        'Villa Interior Designers in Hyderabad',
        'Modern Farmhouse Interiors Telangana',
      ],
    },
  ];

  const currentTabObj = tabs.find((t) => t.id === activeTab) || tabs[0];

  const handlePillClick = (pill: string) => {
    onOpenConsultation(pill);
  };

  return (
    <div className="w-full pt-10 pb-12 ">
      <div className="space-y-6">
        
        {/* Top Header Label */}
        <div className="space-y-3">
          <div className="flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.2em] text-bronze-400">
            <MapPin className="w-4 h-4 text-bronze-400" />
            <span className="w-6 h-[1.5px] bg-bronze-400/60 inline-block"></span>
            <span>HYDERABAD INTERIOR STUDIO DIRECTORY</span>
          </div>

          <h2 className="font-serif text-2xl sm:text-3xl lg:text-[2rem] font-black text-white tracking-tight">
            Interior Design Disciplines & Specializations in Hyderabad
          </h2>

          <p className="text-sand-300 text-xs sm:text-sm max-w-4xl leading-relaxed">
            Explore our comprehensive design capabilities spanning luxury residential homes, modular kitchens, custom wardrobes, and commercial spaces across BHEL, Gachibowli, Jubilee Hills, and greater Hyderabad.
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 pt-2">
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-medium transition-all duration-200 cursor-pointer ${
                  isActive
                    ? 'bg-bronze-500 text-white font-semibold shadow-[0_0_18px_rgba(185,148,116,0.35)] ring-1 ring-bronze-400/50'
                    : 'bg-teal-900/40 text-sand-200 hover:text-white hover:bg-teal-900/80 border border-teal-800/80'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Directory Keyword Pills Grid */}
        <div className="pt-2 flex flex-wrap gap-2.5 sm:gap-3 animate-in fade-in duration-200">
          {currentTabObj.pills.map((pill, idx) => (
            <button
              key={idx}
              onClick={() => handlePillClick(pill)}
              title={`Click to discuss ${pill}`}
              className="bg-[#0a2732]/75 hover:bg-teal-900/90 text-[#b4d2db] hover:text-white border border-teal-800/70 hover:border-bronze-400/80 px-3.5 py-2 rounded-xl text-xs sm:text-[13px] font-normal transition-all duration-150 flex items-center gap-2 group cursor-pointer shadow-xs hover:shadow-brand"
            >
              {/* Checkmark in circle icon matching the reference */}
              <span className="w-4 h-4 rounded-full border border-sand-400/40 group-hover:border-bronze-400 flex items-center justify-center shrink-0 transition-colors">
                <svg
                  className="w-2.5 h-2.5 text-sand-300 group-hover:text-bronze-400 transition-colors"
                  viewBox="0 0 12 12"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <polyline points="2.5 6 5 8.5 9.5 3.5"></polyline>
                </svg>
              </span>
              <span className="truncate">{pill}</span>
            </button>
          ))}
        </div>

      </div>
    </div>
  );
};
