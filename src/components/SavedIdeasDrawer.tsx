import React from 'react';
import { 
  X, 
  Trash2, 
  Sparkles, 
  ArrowRight, 
  MessageSquare, 
  Heart,
  ExternalLink 
} from 'lucide-react';
import { GalleryItem } from '../types';

interface SavedIdeasDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  savedIdeas: GalleryItem[];
  onRemoveIdea: (id: string) => void;
  onClearAll: () => void;
  onOpenConsultationWithIdeas: () => void;
}

export const SavedIdeasDrawer: React.FC<SavedIdeasDrawerProps> = ({
  isOpen,
  onClose,
  savedIdeas,
  onRemoveIdea,
  onClearAll,
  onOpenConsultationWithIdeas,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-teal-950/60 backdrop-blur-xs flex justify-end animate-in fade-in duration-200">
      <div 
        className="w-full max-w-md bg-[#FAF8F5] h-full shadow-2xl flex flex-col border-l border-sand-300 animate-in slide-in-from-right duration-300"
        onClick={(e) => e.stopPropagation()}
      >
        
        {/* Drawer Header */}
        <div className="p-5 border-b border-sand-300 flex items-center justify-between bg-white shrink-0">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-full bg-rose-50 text-rose-600 flex items-center justify-center">
              <Heart className="w-4 h-4 fill-rose-600" />
            </div>
            <div>
              <h3 className="font-serif text-lg font-bold text-teal-950 leading-tight">
                Your Saved Ideas
              </h3>
              <p className="text-xs text-teal-700">
                {savedIdeas.length} {savedIdeas.length === 1 ? 'concept' : 'concepts'} curated
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {savedIdeas.length > 0 && (
              <button
                onClick={onClearAll}
                className="text-xs text-teal-600 hover:text-rose-600 flex items-center gap-1 px-2 py-1 rounded transition-colors"
                title="Clear all saved ideas"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Clear</span>
              </button>
            )}
            <button
              onClick={onClose}
              className="p-1.5 rounded-full text-teal-600 hover:text-teal-950 hover:bg-sand-200 transition-colors"
              aria-label="Close saved ideas drawer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Ideas List */}
        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {savedIdeas.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center p-6 space-y-4 text-teal-700">
              <div className="w-16 h-16 rounded-full bg-sand-200 flex items-center justify-center text-teal-500">
                <Heart className="w-7 h-7" />
              </div>
              <div className="space-y-1">
                <p className="font-serif text-base font-semibold text-teal-950">
                  No saved inspirations yet
                </p>
                <p className="text-xs text-teal-700 max-w-xs">
                  Browse our Design Gallery or Projects and click the heart icon on any photo to pin ideas you love.
                </p>
              </div>
            </div>
          ) : (
            savedIdeas.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-xl p-3 border border-sand-300 shadow-xs flex gap-3 group relative transition-all hover:border-bronze-400"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-24 h-24 object-cover rounded-lg shrink-0"
                />
                <div className="flex-1 flex flex-col justify-between min-w-0 pr-6">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-bronze-700 bg-sand-200 px-2 py-0.5 rounded">
                        {item.space}
                      </span>
                      <span className="text-[10px] text-teal-700 truncate">
                        {item.style}
                      </span>
                    </div>
                    <h4 className="font-serif text-sm font-semibold text-teal-950 truncate">
                      {item.title}
                    </h4>
                    <p className="text-xs text-teal-800 line-clamp-1 mt-0.5">
                      {item.description}
                    </p>
                  </div>

                  <span className="text-[10px] text-teal-600 truncate">
                    {item.location}
                  </span>
                </div>

                <button
                  onClick={() => onRemoveIdea(item.id)}
                  className="absolute top-2.5 right-2.5 text-sand-400 hover:text-rose-600 p-1 rounded-full transition-colors"
                  title="Remove from saved"
                  aria-label="Remove item"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            ))
          )}
        </div>

        {/* Drawer Footer CTA */}
        {savedIdeas.length > 0 && (
          <div className="p-5 border-t border-sand-300 bg-white shrink-0 space-y-3">
            <button
              onClick={() => {
                onClose();
                onOpenConsultationWithIdeas();
              }}
              className="w-full py-3.5 px-4 rounded-full bg-bronze-500 hover:bg-bronze-400 text-teal-950 font-bold text-sm shadow-md hover:shadow-brand transition-all flex items-center justify-center gap-2"
            >
              <Sparkles className="w-4 h-4" />
              <span>Discuss My {savedIdeas.length} Saved Ideas With DGLV</span>
            </button>
            <p className="text-center text-[11px] text-teal-700">
              We'll review your moodboard and prepare personalized material suggestions.
            </p>
          </div>
        )}

      </div>
    </div>
  );
};
