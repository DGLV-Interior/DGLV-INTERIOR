import React from 'react';
import { PageId } from '../types';
import { FooterDirectory } from './FooterDirectory';
import { 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  ArrowUpRight, 
  Heart, 
  ShieldCheck, 
  Sparkles, 
  CheckCircle2
} from 'lucide-react';

interface FooterProps {
  onNavigate: (page: PageId) => void;
  onOpenConsultation: (prefill?: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, onOpenConsultation }) => {
  const handlePageClick = (page: PageId) => {
    onNavigate(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-teal-950 text-sand-100 border-t border-teal-800/80 pt-16 pb-12 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Banner inside Footer */}
        <div className="bg-gradient-to-r from-teal-900 via-teal-850 to-teal-950 rounded-3xl p-8 lg:p-12 border border-teal-800 mb-16 flex flex-col lg:flex-row items-center justify-between gap-8 shadow-2xl">
          <div className="space-y-3 max-w-2xl text-center lg:text-left">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-bronze-500/15 text-bronze-400 text-xs font-semibold tracking-wider uppercase border border-bronze-500/30">
              <Sparkles className="w-3.5 h-3.5 text-bronze-400" />
              Start Your Hyderabad Interior Journey
            </span>
            <h3 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-normal text-white">
              Let's Create a Space You'll Love Coming Home To
            </h3>
            <p className="text-sand-200 text-sm sm:text-base">
              Planning a new home, renovation or interior upgrade in Hyderabad? Talk to the DGLV Interior Design team about your project.
            </p>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
            <button
              onClick={() => onOpenConsultation()}
              className="px-7 py-3.5 rounded-full bg-bronze-500 hover:bg-bronze-400 text-teal-950 font-semibold text-sm transition-all shadow-lg hover:shadow-brand flex items-center justify-center gap-2"
            >
              <span>Book a Free Consultation</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => handlePageClick('contact')}
              className="px-7 py-3.5 rounded-full border border-sand-300/40 hover:border-white text-white font-medium text-sm transition-colors flex items-center justify-center"
            >
              Contact DGLV
            </button>
          </div>
        </div>

        {/* 4 Column Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-14 border-b border-teal-800/80">
          
          {/* Brand Info (4 cols) */}
          <div className="lg:col-span-4 space-y-5">
            {/* Logo in light badge */}
            <div className="bg-white/95 rounded-2xl p-3 inline-block shadow-md">
              <img
                src={`${import.meta.env.BASE_URL}logo.png`}
                alt="DGLV Interior™"
                className="h-9 w-auto object-contain"
              />
            </div>
            
            <p className="text-sand-200 text-sm leading-relaxed max-w-sm">
              DGLV Interior Design is a Hyderabad-based interior design and execution company creating functional, modern and personalised residential and commercial spaces.
            </p>

            <div className="pt-2 flex flex-col gap-2 text-xs text-sand-300">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-bronze-400 shrink-0" />
                <span>10-Year Material Warranty & 45-Day Handover Assurance</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-bronze-400 shrink-0" />
                <span>Transparent BOQ with Factory Precision Fabrication</span>
              </div>
            </div>

            <div className="flex items-center gap-3 pt-3">

              {/* Facebook */}
              <a 
                href="https://facebook.com" 
                target="_blank" 
                rel="noreferrer"
                className="w-9 h-9 rounded-full bg-teal-900 border border-teal-800 hover:bg-bronze-500 hover:text-teal-950 text-sand-200 flex items-center justify-center transition-colors"
                aria-label="Facebook"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M9 8H6v4h3v12h5V12h3.642L18 8h-4V6.333C14 5.374 14.5 5 15.67 5H18V0h-3.808C10.595 0 9 1.583 9 4.615V8z"/>
                </svg>
              </a>

              {/* Instagram */}
              <a 
                href="https://www.instagram.com/dglv.interior?utm_source=qr&igsh=MW5iamJpY29pazh4cw%3D%3D" 
                target="_blank" 
                rel="noreferrer"
                className="w-9 h-9 rounded-full bg-teal-900 border border-teal-800 hover:bg-bronze-500 hover:text-teal-950 text-sand-200 flex items-center justify-center transition-colors"
                aria-label="Instagram"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
              </a>
              
              {/* X (formerly Twitter) */}
              <a 
                href="https://x.com/Dglv_interior" 
                target="_blank" 
                rel="noreferrer"
                className="w-9 h-9 rounded-full bg-teal-900 border border-teal-800 hover:bg-bronze-500 hover:text-teal-950 text-sand-200 flex items-center justify-center transition-colors"
                aria-label="LinkedIn"
              >
                <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                </svg>
              </a>

              {/* YouTube */}
              <a 
                href="https://www.youtube.com/@dglvinterior-p7s9x" 
                target="_blank" 
                rel="noreferrer"
                className="w-9 h-9 rounded-full bg-teal-900 border border-teal-800 hover:bg-bronze-500 hover:text-teal-950 text-sand-200 flex items-center justify-center transition-colors"
                aria-label="LinkedIn"
              >
                <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                </svg>
              </a>

              {/* LinkedIn */}
              <a 
                href="https://www.linkedin.com/in/dglv-interior-b3b103381" 
                target="_blank" 
                rel="noreferrer"
                className="w-9 h-9 rounded-full bg-teal-900 border border-teal-800 hover:bg-bronze-500 hover:text-teal-950 text-sand-200 flex items-center justify-center transition-colors"
                aria-label="LinkedIn"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M4.98 3.5c0 1.381-1.11 2.5-2.48 2.5s-2.48-1.119-2.48-2.5c0-1.38 1.11-2.5 2.48-2.5s2.48 1.12 2.48 2.5zm.02 4.5h-5v16h5v-16zm7.982 0h-4.968v16h4.969v-8.399c0-4.67 6.029-5.052 6.029 0v8.399h4.988v-10.131c0-7.88-8.922-7.593-11.018-3.714v-2.155z"/>
                </svg>
              </a>

            </div>
          </div>

          {/* Quick Navigation (2 cols) */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-bronze-400 font-sans">
              Navigation
            </h4>
            <ul className="space-y-2.5 text-sm text-sand-200">
              <li>
                <button onClick={() => handlePageClick('home')} className="hover:text-bronze-400 transition-colors">
                  Home
                </button>
              </li>
              <li>
                <button onClick={() => handlePageClick('about')} className="hover:text-bronze-400 transition-colors">
                  About DGLV
                </button>
              </li>
              <li>
                <button onClick={() => handlePageClick('services')} className="hover:text-bronze-400 transition-colors">
                  Services
                </button>
              </li>
              <li>
                <button onClick={() => handlePageClick('projects')} className="hover:text-bronze-400 transition-colors">
                  Projects Portfolio
                </button>
              </li>
              <li>
                <button onClick={() => handlePageClick('how-we-work')} className="hover:text-bronze-400 transition-colors">
                  How We Work
                </button>
              </li>
              <li>
                <button onClick={() => handlePageClick('gallery')} className="hover:text-bronze-400 transition-colors">
                  Design Gallery
                </button>
              </li>
              <li>
                <button onClick={() => handlePageClick('contact')} className="hover:text-bronze-400 transition-colors">
                  Contact Us
                </button>
              </li>
            </ul>
          </div>

          {/* Core Services (3 cols) */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-bronze-400 font-sans">
              Services in Hyderabad
            </h4>
            <ul className="space-y-2.5 text-sm text-sand-200">
              <li>
                <button onClick={() => handlePageClick('services')} className="hover:text-bronze-400 transition-colors text-left">
                  Full Home Interiors
                </button>
              </li>
              <li>
                <button onClick={() => handlePageClick('services')} className="hover:text-bronze-400 transition-colors text-left">
                  Modular Kitchen Design
                </button>
              </li>
              <li>
                <button onClick={() => handlePageClick('services')} className="hover:text-bronze-400 transition-colors text-left">
                  Custom Wardrobes & Storage
                </button>
              </li>
              <li>
                <button onClick={() => handlePageClick('services')} className="hover:text-bronze-400 transition-colors text-left">
                  Living Room Interiors
                </button>
              </li>
              <li>
                <button onClick={() => handlePageClick('services')} className="hover:text-bronze-400 transition-colors text-left">
                  Bedroom Interiors
                </button>
              </li>
              <li>
                <button onClick={() => handlePageClick('services')} className="hover:text-bronze-400 transition-colors text-left">
                  Commercial Office Interiors
                </button>
              </li>
              <li>
                <button onClick={() => handlePageClick('services')} className="hover:text-bronze-400 transition-colors text-left">
                  Turnkey Interior Solutions
                </button>
              </li>
            </ul>
          </div>

          {/* Hyderabad Studio & Contact Info (3 cols) */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-bronze-400 font-sans">
              Hyderabad Studio
            </h4>
            <div className="space-y-3.5 text-sm text-sand-200">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-bronze-400 shrink-0 mt-0.5" />
                <span>
                  Mac Society, Bharat Heavy Electricals Limited, Ramachandrapuram (BHEL Township), Hyderabad, Telangana 502032
                </span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-bronze-400 shrink-0" />
                <a href="tel:+919666141369" className="hover:text-bronze-400 transition-colors">
                  +91 9666141369 / +91 9666041369
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-bronze-400 shrink-0" />
                <a href="mailto:info@dglvinterior.com" className="hover:text-bronze-400 transition-colors">
                  info@dglvinterior.com
                </a>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="w-4 h-4 text-bronze-400 shrink-0 mt-0.5" />
                <span>
                  Mon — Sun: 9:00 AM – 9:00 PM<br />
                  <span className="text-sand-300 text-xs">Sunday by advance appointment</span>
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Hyderabad Interior Studio Directory & Specializations Element (As per reference image) */}
        <FooterDirectory 
          onOpenConsultation={onOpenConsultation}
          onNavigate={handlePageClick}
        />

        {/* Hyderabad Locations Served Tag Cloud */}
        <div className="py-6 border-b border-teal-800/80 text-xs text-sand-300">
          <span className="font-semibold text-bronze-300 mr-2">Locations Served Across Hyderabad:</span>
          Jubilee Hills • Banjara Hills • Financial District • Gachibowli • Hitec City • Kokapet • Kondapur • Madhapur • Tellapur • Manikonda • Narsingi • Secunderabad • Miyapur • Kukatpally • Gandipet • Puppalaguda
        </div>

        {/* Bottom Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-sand-300 gap-4">
          <p>
            © {new Date().getFullYear()} DGLV Interior Design. All rights reserved. Hyderabad, Telangana.
          </p>
          <div className="flex items-center gap-6">
            <span className="text-sand-400">Design Your Space. Live Your Story.</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
