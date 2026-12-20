import React, { useState, useEffect } from 'react';
import { PageId, GalleryItem } from '../types';
import { 
  Menu, 
  X, 
  Heart, 
  PhoneCall, 
  Phone,
  Mail,
  Calendar,
  Sparkles,
  ArrowRight
} from 'lucide-react';

interface NavbarProps {
  currentPage: PageId;
  onNavigate: (page: PageId) => void;
  savedIdeas: GalleryItem[];
  onOpenSavedIdeas: () => void;
  onOpenConsultation: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentPage,
  onNavigate,
  savedIdeas,
  onOpenSavedIdeas,
  onOpenConsultation,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems: { id: PageId; label: string }[] = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'services', label: 'Services' },
    { id: 'projects', label: 'Projects' },
    { id: 'how-we-work', label: 'How We Work' },
    { id: 'gallery', label: 'Gallery' },
    { id: 'contact', label: 'Contact' },
  ];

  const handleNavClick = (page: PageId) => {
    onNavigate(page);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-40 transition-all duration-300">
      
      {/* 1. TOP UTILITY BAR (Matches reference screenshot) */}
      <div className="bg-[#F8F9FA] border-b border-sand-200/90 text-slate-600 text-[11px] sm:text-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-1.5 sm:py-3 flex items-center justify-between gap-3">
          
          {/* Left Side: Phone & Email with pipe separator */}
          <div className="flex items-center gap-2 sm:gap-3.5 text-slate-600">
            <a
              href="tel:+919515062911"
              className="inline-flex items-center gap-1.5 hover:text-bronze-600 transition-colors"
              title="Call Us"
            >
              <Phone className="w-3.5 h-3.5 text-teal-800 shrink-0" />
              <span className="font-medium tracking-tight">+919666141369</span>
            </a>

            <span className="text-sand-300 font-light select-none">|</span>

            <a
              href="mailto:info@dglvinterior.com"
              className="inline-flex items-center gap-1.5 hover:text-bronze-600 transition-colors"
              title="Email Us"
            >
              <Mail className="w-3.5 h-3.5 text-teal-800 shrink-0" />
              <span className="font-medium tracking-tight">info@dglvinterior.com</span>
            </a>
          </div>

          {/* Right Side: Social Media Icons (LinkedIn, Facebook, X, Instagram, YouTube) */}
          <div className="flex items-center gap-3 sm:gap-4 text-slate-500 shrink-0">
            
            {/* Facebook */}
            <a
              href="https://www.facebook.com/share/17tZ4QPw8g/"
              target="_blank"
              rel="noreferrer"
              className="hover:text-teal-950 hover:scale-110 transition-all duration-150"
              title="Facebook"
              aria-label="Facebook"
            >
              <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                <path d="M9 8H6v4h3v12h5V12h3.642L18 8h-4V6.333C14 5.374 14.5 5 15.67 5H18V0h-3.808C10.595 0 9 1.583 9 4.615V8z"/>
              </svg>
            </a>

            {/* Instagram */}
            <a
              href="https://www.instagram.com/dglv.interior?utm_source=qr&igsh=MW5iamJpY29pazh4cw%3D%3D"
              target="_blank"
              rel="noreferrer"
              className="hover:text-teal-950 hover:scale-110 transition-all duration-150"
              title="Instagram"
              aria-label="Instagram"
            >
              <svg className="w-3.5 h-3.5 fill-none stroke-current stroke-[1.8]" viewBox="0 0 24 24">
                <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
                <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
              </svg>
            </a>

            {/* X (formerly Twitter) */}
            <a
              href="https://x.com/Dglv_interior"
              target="_blank"
              rel="noreferrer"
              className="hover:text-teal-950 hover:scale-110 transition-all duration-150"
              title="X"
              aria-label="X"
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
              className="hover:text-teal-950 hover:scale-110 transition-all duration-150"
              title="YouTube"
              aria-label="YouTube"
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
              className="hover:text-teal-950 hover:scale-110 transition-all duration-150"
              title="LinkedIn"
              aria-label="LinkedIn"
            >
              <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                <path d="M4.98 3.5c0 1.381-1.11 2.5-2.48 2.5s-2.48-1.119-2.48-2.5c0-1.38 1.11-2.5 2.48-2.5s2.48 1.12 2.48 2.5zm.02 4.5h-5v16h5v-16zm7.982 0h-4.968v16h4.969v-8.399c0-4.67 6.029-5.052 6.029 0v8.399h4.988v-10.131c0-7.88-8.922-7.593-11.018-3.714v-2.155z"/>
              </svg>
            </a>
            
          </div>
        </div>
      </div>

      {/* 2. MAIN NAVIGATION BAR */}
      <div
        className={`transition-all duration-300 ${
          isScrolled
            ? 'glass-header shadow-soft border-b border-sand-300/80 py-2.5 sm:py-3'
            : 'bg-[#FAF8F5]/95 sub-header backdrop-blur-md border-b border-sand-200 py-3 sm:py-3.5 lg:py-4'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            
            {/* Brand Logo with Official DGLV Interior Graphic */}
            <button
              onClick={() => handleNavClick('home')}
              className="flex items-center gap-2 text-left group focus:outline-none cursor-pointer"
              aria-label="DGLV Interior Design Home"
            >
              <img
                src={`${import.meta.env.BASE_URL}logo.png`}
                alt="DGLV Interior™"
                className="h-9 sm:h-10 lg:h-11 w-auto object-contain transition-transform duration-200 group-hover:scale-[1.02]"
              />
            </button>

            {/* Desktop Nav Links */}
            <nav className="hidden lg:flex items-center space-x-1 xl:space-x-2">
              {navItems.map((item) => {
                const isActive = currentPage === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => handleNavClick(item.id)}
                    className={`px-3.5 py-2 text-sm font-medium rounded-full transition-all duration-200 relative cursor-pointer ${
                      isActive
                        ? 'text-teal-900 font-semibold bg-sand-200/90 shadow-xs'
                        : 'text-teal-800/80 hover:text-teal-950 hover:bg-sand-100'
                    }`}
                  >
                    {item.label}
                    {isActive && (
                      <span className="absolute bottom-1.5 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-bronze-500"></span>
                    )}
                  </button>
                );
              })}
            </nav>

            {/* Right Action Icons & CTAs */}
            <div className="flex items-center space-x-2 sm:space-x-3">
              
              {/* Saved Ideas / Moodboard Badge Button */}
              <button
                onClick={onOpenSavedIdeas}
                className="relative p-2.5 rounded-full text-teal-900 hover:bg-sand-200 transition-colors focus:outline-none cursor-pointer"
                title="View Saved Ideas"
                aria-label="View Saved Ideas"
              >
                <Heart className={`w-5 h-5 ${savedIdeas.length > 0 ? 'text-rose-500 fill-rose-500 animate-pulse' : ''}`} />
                {savedIdeas.length > 0 && (
                  <span className="absolute -top-1 -right-1 bg-bronze-500 text-white text-[11px] font-bold rounded-full w-5 h-5 flex items-center justify-center shadow-xs">
                    {savedIdeas.length}
                  </span>
                )}
              </button>

              {/* Quick Consultation CTA */}
              <button
                onClick={onOpenConsultation}
                className="hidden sm:inline-flex items-center gap-2 bg-teal-900 text-white hover:bg-bronze-500 hover:text-teal-950 active:scale-95 text-xs lg:text-sm font-semibold px-4 lg:px-5 py-2.5 rounded-full transition-all duration-200 shadow-sm hover:shadow-brand cursor-pointer"
              >
                <Calendar className="w-4 h-4 text-bronze-300" />
                <span>Book Consultation</span>
              </button>

              {/* Mobile Hamburger Toggle */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="lg:hidden p-2.5 rounded-lg text-teal-900 hover:bg-sand-200 focus:outline-none cursor-pointer"
                aria-label="Toggle navigation menu"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#FAF8F5] border-b border-sand-300 px-4 pt-3 pb-6 shadow-xl animate-in slide-in-from-top-4 duration-200">
          <div className="flex flex-col space-y-1">
            {navItems.map((item) => {
              const isActive = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`flex items-center justify-between px-4 py-3 rounded-xl text-left text-base font-medium transition-colors ${
                    isActive
                      ? 'bg-sand-200 text-teal-950 font-semibold'
                      : 'text-teal-800 hover:bg-sand-100 hover:text-teal-950'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive ? (
                    <span className="w-2 h-2 rounded-full bg-bronze-500"></span>
                  ) : (
                    <ArrowRight className="w-4 h-4 text-sand-400" />
                  )}
                </button>
              );
            })}
          </div>

          <div className="mt-4 pt-4 border-t border-sand-300 flex flex-col gap-3">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenConsultation();
              }}
              className="w-full py-3 bg-teal-900 text-white rounded-xl font-semibold flex items-center justify-center gap-2 hover:bg-bronze-500 hover:text-teal-950 transition-colors shadow-sm cursor-pointer"
            >
              <Calendar className="w-4 h-4 text-bronze-300" />
              <span>Book a Free Consultation</span>
            </button>

            <a
              href="tel:+919515062911"
              className="w-full py-2.5 border border-sand-400 text-teal-900 rounded-xl font-medium flex items-center justify-center gap-2 hover:bg-sand-100 transition-colors text-sm"
            >
              <PhoneCall className="w-4 h-4 text-bronze-500" />
              <span>Call Us: +919515062911</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
