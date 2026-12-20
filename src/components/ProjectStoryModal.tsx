import React, { useState } from 'react';
import { 
  X, 
  MapPin, 
  Maximize2, 
  Calendar, 
  Layers, 
  Sparkles, 
  ArrowRight, 
  ChevronRight, 
  Check, 
  CheckCircle2,
  FileText,
  Compass,
  Palette,
  Package,
  Eye,
  Hammer,
  Award
} from 'lucide-react';
import { Project } from '../types';

interface ProjectStoryModalProps {
  project: Project | null;
  onClose: () => void;
  onOpenConsultation: () => void;
}

export const ProjectStoryModal: React.FC<ProjectStoryModalProps> = ({
  project,
  onClose,
  onOpenConsultation,
}) => {
  const [activeStoryStage, setActiveStoryStage] = useState<number>(0);
  const [selectedPhoto, setSelectedPhoto] = useState<string | null>(null);

  if (!project) return null;

  const storyStages = [
    {
      id: 'brief',
      label: '01 Client Brief',
      icon: FileText,
      title: 'The Challenge & Client Vision',
      content: project.story.clientBrief,
    },
    {
      id: 'planning',
      label: '02 Space Planning',
      icon: Compass,
      title: 'Ergonomic Layout & Circulation',
      content: project.story.spacePlanning,
    },
    {
      id: 'concept',
      label: '03 Design Concept',
      icon: Palette,
      title: 'Aesthetic Direction & Lighting Logic',
      content: project.story.designConcept,
    },
    {
      id: 'materials',
      label: '04 Materials',
      icon: Package,
      title: 'Selected Surface & Hardware Palette',
      isMaterialsList: true,
      items: project.story.materials,
    },
    {
      id: '3d',
      label: '05 3D Visualisation',
      icon: Eye,
      title: 'Realistic Pre-Execution Simulation',
      content: project.story.visualisation3D,
    },
    {
      id: 'execution',
      label: '06 Execution',
      icon: Hammer,
      title: 'Modular Fabrication & Site Management',
      content: project.story.executionNotes,
    },
    {
      id: 'reveal',
      label: '07 Final Reveal',
      icon: Award,
      title: 'Move-in Ready Handover & Client Experience',
      content: project.story.finalReveal,
    },
  ];

  const currentStage = storyStages[activeStoryStage];

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-teal-950/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-4 lg:p-6 animate-in fade-in duration-200">
      <div 
        className="bg-[#FAF8F5] border border-sand-300 w-full max-w-5xl rounded-2xl sm:rounded-3xl shadow-2xl overflow-hidden relative my-auto max-h-[94vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        
        {/* Modal Header Bar */}
        <div className="bg-teal-900 text-white p-5 sm:p-6 flex items-start justify-between relative shrink-0 border-b border-teal-800">
          <div className="space-y-1 pr-6">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[11px] font-bold uppercase tracking-wider text-bronze-300 bg-teal-800 px-2.5 py-0.5 rounded-full border border-bronze-400/20">
                {project.propertyType}
              </span>
              <span className="text-xs text-sand-300 flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-bronze-400" />
                {project.location}
              </span>
              <span className="text-xs text-sand-300">• {project.area}</span>
              <span className="text-xs text-sand-300">• Handed Over {project.completionYear}</span>
            </div>
            <h2 className="font-serif text-2xl sm:text-3xl font-black text-white pt-1">
              {project.title}
            </h2>
            <p className="text-sand-200 text-xs sm:text-sm italic">
              "{project.tagline}"
            </p>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-full text-sand-300 hover:text-white hover:bg-teal-800 transition-colors focus:outline-none shrink-0"
            aria-label="Close dialog"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Scrollable Content */}
        <div className="p-5 sm:p-8 overflow-y-auto space-y-8 flex-1">
          
          {/* Main Visual Carousel / Gallery Grid */}
          <div className="space-y-3">
            <div className="aspect-[16/9] sm:aspect-[21/9] w-full rounded-2xl overflow-hidden relative shadow-md group image-sheen-container">
              <img
                src={selectedPhoto || project.coverImage}
                alt={project.title}
                key={selectedPhoto || project.coverImage}
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 animate-in fade-in zoom-in-95 duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-teal-950/75 via-transparent to-transparent flex items-end p-4 sm:p-6 pointer-events-none">
                <div className="text-white text-xs sm:text-sm font-medium backdrop-blur-md bg-teal-900/80 px-3.5 py-1.5 rounded-full border border-white/10 shadow-sm flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-bronze-400 animate-pulse" />
                  <span>{project.style} • Hyderabad Execution</span>
                </div>
              </div>
            </div>

            {/* Thumbnail Row */}
            <div className="flex gap-2.5 overflow-x-auto pb-1">
              {[project.coverImage, ...project.galleryImages].map((imgUrl, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedPhoto(imgUrl)}
                  className={`relative w-20 h-16 sm:w-28 sm:h-20 rounded-xl overflow-hidden shrink-0 border-2 transition-all group ${
                    (selectedPhoto || project.coverImage) === imgUrl
                      ? 'border-bronze-500 ring-2 ring-bronze-400/40 scale-95 shadow-md'
                      : 'border-transparent opacity-70 hover:opacity-100 hover:scale-102'
                  }`}
                >
                  <img src={imgUrl} alt="Thumbnail" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                </button>
              ))}
            </div>
          </div>

          {/* Key Highlights Pill Row */}
          <div className="bg-sand-100 rounded-2xl p-5 border border-sand-300">
            <h4 className="text-xs font-bold uppercase tracking-wider text-teal-950 mb-3 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-bronze-600" />
              Project Highlights
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {project.keyHighlights.map((hl, i) => (
                <div key={i} className="flex items-start gap-2 text-xs sm:text-sm text-teal-900">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>{hl}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Structured Project Story: 7 Stages Interactive Walkthrough */}
          <div className="space-y-4">
            <div className="space-y-1">
              <span className="text-[11px] font-bold uppercase tracking-wider text-bronze-700">
                Behind the Design
              </span>
              <h3 className="font-serif text-xl sm:text-2xl font-bold text-teal-950">
                Project Journey: Concept to Completion
              </h3>
              <p className="text-xs sm:text-sm text-teal-800">
                Follow each step of how this Hyderabad residence was transformed from the initial client brief to final handover.
              </p>
            </div>

            {/* Stage Tabs Navigation */}
            <div className="flex gap-2 overflow-x-auto pb-2 border-b border-sand-300">
              {storyStages.map((stage, idx) => {
                const IconComponent = stage.icon;
                const isActive = activeStoryStage === idx;
                return (
                  <button
                    key={stage.id}
                    onClick={() => setActiveStoryStage(idx)}
                    className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
                      isActive
                        ? 'bg-teal-900 text-white shadow-sm'
                        : 'bg-sand-200/90 text-teal-800 hover:bg-sand-200 hover:text-teal-950'
                    }`}
                  >
                    <IconComponent className={`w-3.5 h-3.5 ${isActive ? 'text-bronze-300' : 'text-teal-600'}`} />
                    <span>{stage.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Active Stage Display Box */}
            <div className="bg-white rounded-2xl p-6 border border-sand-300 shadow-soft animate-in fade-in duration-200">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-9 h-9 rounded-xl bg-bronze-100 text-bronze-700 flex items-center justify-center">
                  {React.createElement(currentStage.icon, { className: 'w-5 h-5' })}
                </div>
                <div>
                  <span className="text-[11px] uppercase tracking-wider text-teal-600 font-bold">
                    Stage {activeStoryStage + 1} of 7
                  </span>
                  <h4 className="font-serif text-lg font-bold text-teal-950">
                    {currentStage.title}
                  </h4>
                </div>
              </div>

              {currentStage.isMaterialsList && currentStage.items ? (
                <div className="space-y-2 pt-2">
                  <p className="text-xs text-teal-800 mb-3">
                    Curated materials specifically approved and tested for longevity in Hyderabad conditions:
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {currentStage.items.map((mat, i) => (
                      <div key={i} className="flex items-center gap-2.5 p-3 rounded-xl bg-sand-100 border border-sand-200 text-xs font-medium text-teal-900">
                        <Check className="w-4 h-4 text-bronze-600 shrink-0" />
                        <span>{mat}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <p className="text-sm text-teal-900 leading-relaxed pt-1">
                  {currentStage.content}
                </p>
              )}

              {/* Prev / Next Stage Buttons */}
              <div className="mt-6 pt-4 border-t border-sand-200 flex items-center justify-between text-xs">
                <button
                  disabled={activeStoryStage === 0}
                  onClick={() => setActiveStoryStage(prev => Math.max(0, prev - 1))}
                  className="px-3 py-1.5 rounded-lg text-teal-800 hover:text-teal-950 disabled:opacity-30 disabled:pointer-events-none font-medium"
                >
                  ← Previous Step
                </button>
                <div className="text-teal-600 font-medium">
                  {activeStoryStage + 1} / {storyStages.length}
                </div>
                <button
                  disabled={activeStoryStage === storyStages.length - 1}
                  onClick={() => setActiveStoryStage(prev => Math.min(storyStages.length - 1, prev + 1))}
                  className="px-4 py-1.5 rounded-lg bg-sand-200 hover:bg-sand-300 text-teal-950 disabled:opacity-30 disabled:pointer-events-none font-medium flex items-center gap-1.5"
                >
                  <span>Next Step</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>

          {/* Bottom Consultation CTA */}
          <div className="bg-gradient-to-r from-teal-900 to-teal-950 text-white rounded-2xl p-6 flex flex-col sm:flex-row items-center justify-between gap-4 border border-teal-800">
            <div className="text-center sm:text-left">
              <h4 className="font-serif text-lg font-bold">
                Like this design style for your Hyderabad home?
              </h4>
              <p className="text-xs text-sand-200 mt-0.5">
                We can customize this exact layout and material aesthetic for your floor plan.
              </p>
            </div>
            <button
              onClick={() => {
                onClose();
                onOpenConsultation();
              }}
              className="px-6 py-2.5 rounded-full bg-bronze-500 hover:bg-bronze-400 text-teal-950 font-bold text-xs sm:text-sm whitespace-nowrap shadow-md hover:shadow-brand transition-all"
            >
              Get Estimate for Your Space
            </button>
          </div>

        </div>

      </div>
    </div>
  );
};
