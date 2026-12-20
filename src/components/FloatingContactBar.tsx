import React from 'react';
import { MessageSquare, Phone, Calendar } from 'lucide-react';

interface FloatingContactBarProps {
  onOpenConsultation: () => void;
}

export const FloatingContactBar: React.FC<FloatingContactBarProps> = ({ onOpenConsultation }) => {
  return (
    <div className="fixed bottom-5 right-5 z-40 flex items-center gap-2.5 sm:gap-3">
      {/* WhatsApp Quick Chat */}
      <a
        href="https://wa.me/919121056789?text=Hi%20DGLV%20Interiors,%20I%20would%20like%20to%20discuss%20an%20interior%20design%20project%20in%20Hyderabad."
        target="_blank"
        rel="noreferrer"
        className="w-12 h-12 sm:w-13 sm:h-13 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white flex items-center justify-center shadow-lg hover:shadow-emerald-500/40 hover:scale-105 active:scale-95 transition-all"
        title="Chat on WhatsApp"
        aria-label="Chat on WhatsApp"
      >
        <MessageSquare className="w-6 h-6" />
      </a>

      {/* Call Direct */}
      <a
        href="tel:+919121056789"
        className="hidden md:flex w-12 h-12 rounded-full bg-teal-900 hover:bg-bronze-500 text-white items-center justify-center shadow-lg hover:scale-105 active:scale-95 transition-all"
        title="Call DGLV Hyderabad"
        aria-label="Call DGLV Hyderabad"
      >
        <Phone className="w-5 h-5 text-bronze-300" />
      </a>

      {/* Quick Consultation Pill on Mobile & Desktop */}
      <button
        onClick={onOpenConsultation}
        className="hidden sm:inline-flex items-center gap-2 bg-bronze-500 hover:bg-bronze-400 text-teal-950 font-bold text-xs sm:text-sm px-4 py-3 rounded-full shadow-lg hover:shadow-brand hover:scale-105 active:scale-95 transition-all"
      >
        <Calendar className="w-4 h-4 text-teal-950" />
        <span>Book Consultation</span>
      </button>
    </div>
  );
};
