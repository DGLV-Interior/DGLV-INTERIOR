import React from 'react';

interface PageHeaderProps {
  badge: string;
  title: string;
  highlightText?: string;
  italicSubtitle?: string;
  description?: string;
  bgImage: string;
  children?: React.ReactNode;
}

export const PageHeader: React.FC<PageHeaderProps> = ({
  badge,
  title,
  highlightText,
  italicSubtitle,
  description,
  bgImage,
  children,
}) => {
  return (
    <div className="relative w-full overflow-hidden bg-teal-950 text-white select-none border-b border-teal-900">
      
      {/* Background Image: Vivid, clearly visible with balanced cinematic tint */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <img
          src={bgImage}
          alt={title}
          className="w-full h-full object-cover object-center scale-105 animate-kenburns-0 transition-transform duration-1000"
        />
        
        {/* Balanced Dark Vignette Overlays: Keeps image clearly visible while guaranteeing crisp text readability */}
        <div className="absolute inset-0 bg-teal-950/45" />
        <div className="absolute inset-0 bg-gradient-to-t from-teal-950/85 via-transparent to-teal-950/60" />
      </div>

      {/* Main Content Container */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-36 sm:pt-42 lg:pt-48 pb-14 sm:pb-18 lg:pb-20 text-center flex flex-col items-center space-y-5">
        
        {/* Brand Badge */}
        <div className="inline-flex items-center gap-2 bg-teal-950/90 border border-bronze-400/40 text-bronze-300 text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.2em] px-3.5 sm:px-4 py-1.5 rounded-full backdrop-blur-md shadow-lg">
          <span className="w-1.5 h-1.5 rounded-full bg-bronze-400 animate-pulse" />
          <span>{badge}</span>
        </div>

        {/* Page Title with Kitami Serif Typography & Crisp Drop Shadow */}
        <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-normal text-white leading-[1.12] tracking-tight max-w-4xl drop-shadow-[0_2px_12px_rgba(0,0,0,0.85)]">
          {title}{' '}
          {highlightText && (
            <span className="text-bronze-400 font-serif">{highlightText}</span>
          )}
        </h1>

        {/* Italic Subtitle */}
        {italicSubtitle && (
          <p className="font-serif italic text-lg sm:text-2xl text-bronze-300 font-normal max-w-3xl drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]">
            {italicSubtitle}
          </p>
        )}

        {/* Descriptive Intro Paragraph */}
        {description && (
          <p className="text-white/90 text-sm sm:text-base lg:text-lg max-w-2xl sm:max-w-3xl leading-relaxed font-normal drop-shadow-[0_1px_6px_rgba(0,0,0,0.8)]">
            {description}
          </p>
        )}

        {/* Optional Slot for Action Pills / Filters */}
        {children && (
          <div className="pt-3 w-full">
            {children}
          </div>
        )}

      </div>

      {/* Decorative Bottom Border Accent */}
      <div className="h-px w-full bg-bronze-400/30" />
    </div>
  );
};
