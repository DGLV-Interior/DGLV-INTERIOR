import React, { useState } from 'react';
import { PageId, GalleryItem } from '../types';
import { GALLERY_ITEMS } from '../data/mockData';
import { PageHeader } from '../components/PageHeader';
import { 
  Heart, 
  MapPin, 
  Sparkles, 
  Maximize2, 
  X, 
  ArrowRight, 
  Filter, 
  Check, 
  Share2 
} from 'lucide-react';

interface GalleryPageProps {
  onNavigate: (page: PageId) => void;
  onOpenConsultation: () => void;
  savedIdeas: GalleryItem[];
  onToggleSaveIdea: (item: GalleryItem) => void;
}

export const GalleryPage: React.FC<GalleryPageProps> = ({
  onNavigate,
  onOpenConsultation,
  savedIdeas,
  onToggleSaveIdea,
}) => {
  const [selectedSpace, setSelectedSpace] = useState<string>('All');
  const [selectedStyle, setSelectedStyle] = useState<string>('All');
  const [activeLightboxItem, setActiveLightboxItem] = useState<GalleryItem | null>(null);

  const spaces = [
    'All',
    'Living Room',
    'Modular Kitchen',
    'Bedroom',
    'Wardrobe & Storage',
    'Complete Home',
  ];

  const styles = [
    'All',
    'Modern',
    'Contemporary',
    'Minimal',
    'Warm & Natural',
    'Luxury',
    'Functional',
  ];

  const filteredItems = GALLERY_ITEMS.filter((item) => {
    const matchesSpace = selectedSpace === 'All' || item.space === selectedSpace;
    const matchesStyle = selectedStyle === 'All' || item.style === selectedStyle;
    return matchesSpace && matchesStyle;
  });

  const isSaved = (id: string) => savedIdeas.some((item) => item.id === id);

  return (
    <div className="pb-20 space-y-16 sm:space-y-24 selection:bg-bronze-200 selection:text-teal-950">
      
      {/* 1. PAGE TITLE BACKGROUND HEADER */}
      <PageHeader
        badge="Inspiration Gallery"
        title="Interior Design Gallery:"
        highlightText="Real Hyderabad Spaces"
        italicSubtitle="Get Inspired by Thoughtfully Planned Interiors"
        description="Explore our gallery for ideas, inspiration and design possibilities. From contemporary living rooms and elegant bedrooms to modular kitchens, wardrobes and complete homes across Hyderabad."
        bgImage="https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=2400&q=85"
      />


      {/* 2. SPACES & STYLE FILTER CONTROLS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        
        <div className="bg-white p-6 rounded-3xl border border-sand-300 shadow-soft space-y-5">
          
          {/* Space Filter */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold uppercase tracking-wider text-teal-950">
                Filter by Space:
              </span>
              <span className="text-xs text-teal-700">
                Showing {filteredItems.length} curated designs
              </span>
            </div>
            <div className="flex flex-wrap gap-2">
              {spaces.map((sp) => (
                <button
                  key={sp}
                  onClick={() => setSelectedSpace(sp)}
                  className={`px-4 py-2 rounded-full text-xs font-semibold transition-all ${
                    selectedSpace === sp
                      ? 'bg-teal-900 text-white shadow-xs'
                      : 'bg-sand-100 text-teal-900 hover:bg-sand-200'
                  }`}
                >
                  {sp}
                </button>
              ))}
            </div>
          </div>

          {/* Style Filter */}
          <div className="pt-4 border-t border-sand-200">
            <span className="text-xs font-bold uppercase tracking-wider text-teal-950 block mb-2">
              Find Your Interior Style:
            </span>
            <div className="flex flex-wrap gap-2">
              {styles.map((st) => (
                <button
                  key={st}
                  onClick={() => setSelectedStyle(st)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all ${
                    selectedStyle === st
                      ? 'bg-bronze-500 text-teal-950 shadow-xs font-bold'
                      : 'bg-sand-100 text-teal-900 hover:bg-sand-200'
                  }`}
                >
                  {st}
                </button>
              ))}
            </div>
          </div>

        </div>

        {/* Tip for Saving Ideas */}
        <div className="bg-sand-100 border border-sand-300 rounded-2xl p-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-teal-900">
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-full bg-rose-100 text-rose-600 flex items-center justify-center shrink-0">
              <Heart className="w-4 h-4 fill-rose-600" />
            </div>
            <span>
              <strong>Tip:</strong> Click the heart icon on any image to save ideas to your moodboard. You can submit your saved ideas directly during consultation!
            </span>
          </div>

          <span className="font-semibold text-bronze-700 shrink-0">
            {savedIdeas.length} idea{savedIdeas.length === 1 ? '' : 's'} saved so far
          </span>
        </div>
      </section>


      {/* 3. MASONRY / RESPONSIVE GRID */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {filteredItems.map((item) => {
            const saved = isSaved(item.id);
            return (
              <div
                key={item.id}
                className="bg-white rounded-3xl overflow-hidden border border-sand-300 shadow-soft hover:shadow-[0_22px_45px_-12px_rgba(8,46,59,0.18)] hover:-translate-y-1.5 transition-all duration-500 flex flex-col group"
              >
                {/* Image Box */}
                <div className="aspect-[4/3] w-full overflow-hidden relative cursor-pointer image-sheen-container" onClick={() => setActiveLightboxItem(item)}>
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-110 group-hover:brightness-[1.03] transition-all duration-700 ease-out"
                  />
                  
                  {/* Space Tag */}
                  <div className="absolute top-3.5 left-3.5 z-10 bg-teal-900/85 backdrop-blur-md text-white text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full border border-white/10 group-hover:bg-bronze-500 group-hover:text-teal-950 transition-colors duration-300">
                    {item.space}
                  </div>

                  {/* Save Idea Heart Button */}
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onToggleSaveIdea(item);
                    }}
                    className={`absolute top-3.5 right-3.5 z-10 w-9 h-9 rounded-full flex items-center justify-center shadow-md backdrop-blur-md transition-all hover:scale-110 active:scale-90 ${
                      saved
                        ? 'bg-rose-500 text-white hover:bg-rose-600'
                        : 'bg-white/95 text-teal-900 hover:text-rose-600 hover:bg-white'
                    }`}
                    title={saved ? 'Remove from saved' : 'Save to moodboard'}
                    aria-label="Save idea"
                  >
                    <Heart className={`w-4 h-4 ${saved ? 'fill-white' : ''}`} />
                  </button>

                  {/* Location Pill */}
                  <div className="absolute bottom-3.5 left-3.5 z-10 bg-white/95 backdrop-blur-md text-teal-950 text-[11px] font-bold px-2.5 py-1 rounded-full flex items-center gap-1 shadow-md">
                    <MapPin className="w-3 h-3 text-bronze-600" />
                    <span>{item.location}</span>
                  </div>

                  {/* Trendy Center Hover View Pill */}
                  <div className="absolute inset-0 bg-gradient-to-t from-teal-950/75 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center p-4 z-10">
                    <span className="bg-white/95 backdrop-blur-md text-teal-950 text-xs font-bold px-4 py-2 rounded-full shadow-xl transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300 flex items-center gap-1.5 border border-sand-200">
                      <Maximize2 className="w-3.5 h-3.5 text-bronze-600" />
                      <span>Click to Enlarge</span>
                    </span>
                  </div>
                </div>

                {/* Details Box */}
                <div className="p-6 flex-1 flex flex-col justify-between space-y-3">
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-bronze-700">
                      {item.style} Style
                    </span>
                    <h3 className="font-serif text-lg font-bold text-teal-950 group-hover:text-bronze-600 transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-xs text-teal-800 line-clamp-2 mt-1">
                      {item.description}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-sand-200 flex items-center justify-between text-xs text-teal-700">
                    <span className="truncate pr-2">
                      <strong className="text-teal-950">Materials:</strong> {item.materials}
                    </span>
                    <button
                      onClick={() => setActiveLightboxItem(item)}
                      className="text-bronze-700 hover:text-bronze-800 font-bold shrink-0 flex items-center gap-1"
                    >
                      <Maximize2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

              </div>
            );
          })}
        </div>
      </section>


      {/* 4. LIGHTBOX MODAL */}
      {activeLightboxItem && (
        <div 
          className="fixed inset-0 z-50 overflow-y-auto bg-teal-950/85 backdrop-blur-md flex items-center justify-center p-4 animate-in fade-in duration-200"
          onClick={() => setActiveLightboxItem(null)}
        >
          <div 
            className="bg-[#FAF8F5] border border-sand-300 w-full max-w-4xl rounded-3xl shadow-2xl overflow-hidden relative my-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[16/10] w-full bg-black">
              <img
                src={activeLightboxItem.image}
                alt={activeLightboxItem.title}
                className="w-full h-full object-cover"
              />
              <button
                onClick={() => setActiveLightboxItem(null)}
                className="absolute top-4 right-4 p-2 rounded-full bg-teal-950/80 text-white hover:bg-black transition-colors"
                aria-label="Close lightbox"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 sm:p-8 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs font-bold uppercase tracking-wider text-bronze-700 bg-sand-200 px-3 py-0.5 rounded-full">
                      {activeLightboxItem.space}
                    </span>
                    <span className="text-xs text-teal-700">
                      {activeLightboxItem.style} Style
                    </span>
                    <span className="text-xs text-teal-600">• {activeLightboxItem.location}</span>
                  </div>
                  <h3 className="font-serif text-2xl font-bold text-teal-950">
                    {activeLightboxItem.title}
                  </h3>
                </div>

                <button
                  onClick={() => onToggleSaveIdea(activeLightboxItem)}
                  className={`px-5 py-2.5 rounded-full text-xs font-bold flex items-center justify-center gap-2 transition-all ${
                    isSaved(activeLightboxItem.id)
                      ? 'bg-rose-500 text-white hover:bg-rose-600'
                      : 'bg-sand-200 text-teal-950 hover:bg-sand-300'
                  }`}
                >
                  <Heart className={`w-4 h-4 ${isSaved(activeLightboxItem.id) ? 'fill-white' : ''}`} />
                  <span>{isSaved(activeLightboxItem.id) ? 'Saved in Moodboard' : 'Save This Idea'}</span>
                </button>
              </div>

              <p className="text-teal-900 text-sm leading-relaxed">
                {activeLightboxItem.description}
              </p>

              <div className="p-4 rounded-2xl bg-sand-100 border border-sand-300 text-xs text-teal-900">
                <strong className="text-teal-950 block mb-1">Materials & Finishes Specified:</strong>
                {activeLightboxItem.materials}
              </div>

              <div className="pt-2 flex flex-col sm:flex-row gap-3 justify-end">
                <button
                  onClick={() => {
                    setActiveLightboxItem(null);
                    onOpenConsultation();
                  }}
                  className="px-6 py-2.5 rounded-full bg-bronze-500 hover:bg-bronze-400 text-teal-950 font-bold text-xs sm:text-sm transition-all shadow-sm"
                >
                  Request Similar Look for My Home
                </button>
              </div>
            </div>
          </div>
        </div>
      )}


      {/* 5. CTA: DISCUSS YOUR IDEAS WITH US */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="bg-sand-100 rounded-3xl p-8 sm:p-12 border border-sand-300 shadow-soft max-w-4xl mx-auto space-y-6">
          <h2 className="font-serif text-3xl sm:text-4xl font-black text-teal-950">
            Save the Ideas You Like and Discuss Them With Us
          </h2>
          <p className="text-teal-900/80 text-base max-w-xl mx-auto">
            Our Hyderabad designers will review your selected photos, analyze your floor plan, and suggest the right materials and layouts.
          </p>
          <button
            onClick={onOpenConsultation}
            className="px-8 py-3.5 rounded-full bg-bronze-500 hover:bg-bronze-400 text-teal-950 font-bold text-sm shadow-md hover:shadow-brand transition-all inline-flex items-center gap-2"
          >
            <span>Discuss Your Ideas With Us</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>

    </div>
  );
};
