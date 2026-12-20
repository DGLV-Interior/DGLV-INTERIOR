import React, { useState } from 'react';
import { PageId, Project } from '../types';
import { PROJECTS_DATA } from '../data/mockData';
import { PageHeader } from '../components/PageHeader';
import { 
  MapPin, 
  ArrowRight, 
  Sparkles, 
  Calendar, 
  Compass, 
  Palette, 
  Layers, 
  CheckCircle2, 
  Eye, 
  Maximize2 
} from 'lucide-react';

interface ProjectsPageProps {
  onNavigate: (page: PageId) => void;
  onOpenConsultation: () => void;
  onSelectProject: (project: Project) => void;
}

export const ProjectsPage: React.FC<ProjectsPageProps> = ({
  onNavigate,
  onOpenConsultation,
  onSelectProject,
}) => {
  const [filterType, setFilterType] = useState<string>('All');
  const [spaceFilter, setSpaceFilter] = useState<string>('All');

  const propertyFilters = [
    'All',
    'Modern Apartments',
    'Family Homes',
    'Villas & Independent Homes',
    'Commercial Office',
  ];

  const spaceCategories = [
    'All',
    'Complete Homes',
    'Living Rooms',
    'Modular Kitchens',
    'Bedrooms',
    'Wardrobes',
  ];

  const filteredProjects = PROJECTS_DATA.filter((project) => {
    const matchesProp = filterType === 'All' || project.propertyType === filterType;
    const matchesSpace = spaceFilter === 'All' || project.spaceCategory === spaceFilter;
    return matchesProp && matchesSpace;
  });

  return (
    <div className="pb-20 space-y-16 sm:space-y-24 selection:bg-bronze-200 selection:text-teal-950">
      
      {/* 1. PAGE TITLE BACKGROUND HEADER */}
      <PageHeader
        badge="DGLV Interior Design Portfolio"
        title="Our Interior Design"
        highlightText="Projects in Hyderabad"
        italicSubtitle="Spaces Designed With Purpose & Precision"
        description="Every project starts with a unique requirement and lifestyle. Explore our portfolio of contemporary apartments, family residences, luxury villas, and modular kitchens across Hyderabad."
        bgImage="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=2400&q=85"
      >
        {/* Quick Filter Bar embedded in Header */}
        <div className="flex flex-wrap items-center justify-center gap-2 pt-2">
          {propertyFilters.map((prop) => (
            <button
              key={prop}
              onClick={() => setFilterType(prop)}
              className={`px-4 py-2 rounded-full text-xs font-bold transition-all cursor-pointer ${
                filterType === prop
                  ? 'bg-bronze-500 text-teal-950 shadow-md'
                  : 'bg-white/10 text-sand-200 hover:bg-white/20 hover:text-white border border-white/20 backdrop-blur-md'
              }`}
            >
              {prop}
            </button>
          ))}
        </div>
      </PageHeader>


      {/* 2. RESIDENTIAL INTERIOR PROJECTS CATEGORY HIGHLIGHTS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          <div className="bg-sand-100 p-6 sm:p-7 rounded-3xl border border-sand-300 shadow-xs space-y-2.5">
            <span className="text-[11px] font-bold uppercase tracking-wider text-bronze-700">Category 01</span>
            <h3 className="font-serif text-xl font-bold text-teal-950">
              Modern Apartments
            </h3>
            <p className="text-xs sm:text-sm text-teal-800 leading-relaxed">
              Contemporary interiors designed to maximise available space while creating a comfortable and visually refined home.
            </p>
          </div>

          <div className="bg-sand-100 p-6 sm:p-7 rounded-3xl border border-sand-300 shadow-xs space-y-2.5">
            <span className="text-[11px] font-bold uppercase tracking-wider text-bronze-700">Category 02</span>
            <h3 className="font-serif text-xl font-bold text-teal-950">
              Family Homes
            </h3>
            <p className="text-xs sm:text-sm text-teal-800 leading-relaxed">
              Functional interiors planned around everyday routines, storage requirements and the needs of the entire family.
            </p>
          </div>

          <div className="bg-sand-100 p-6 sm:p-7 rounded-3xl border border-sand-300 shadow-xs space-y-2.5">
            <span className="text-[11px] font-bold uppercase tracking-wider text-bronze-700">Category 03</span>
            <h3 className="font-serif text-xl font-bold text-teal-950">
              Villas & Independent Homes
            </h3>
            <p className="text-xs sm:text-sm text-teal-800 leading-relaxed">
              Larger spaces require a more considered approach to planning, proportions, materials and detailing.
            </p>
          </div>

        </div>
      </section>


      {/* 3. FILTER TABS & PROJECT GRID */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        {/* Dual Filter Controls */}
        <div className="bg-white p-5 rounded-3xl border border-sand-300 shadow-soft flex flex-col lg:flex-row items-center justify-between gap-6">
          {/* Property Type Tabs */}
          <div className="space-y-1.5 w-full lg:w-auto">
            <span className="text-[11px] font-bold uppercase tracking-wider text-teal-700 block">
              Filter by Property:
            </span>
            <div className="flex flex-wrap gap-2">
              {propertyFilters.map((type) => (
                <button
                  key={type}
                  onClick={() => setFilterType(type)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all ${
                    filterType === type
                      ? 'bg-teal-900 text-white shadow-xs'
                      : 'bg-sand-100 text-teal-900 hover:bg-sand-200'
                  }`}
                >
                  {type}
                </button>
              ))}
            </div>
          </div>

          {/* Space Filter Tabs */}
          <div className="space-y-1.5 w-full lg:w-auto">
            <span className="text-[11px] font-bold uppercase tracking-wider text-teal-700 block">
              Explore by Space:
            </span>
            <div className="flex flex-wrap gap-2">
              {spaceCategories.map((space) => (
                <button
                  key={space}
                  onClick={() => setSpaceFilter(space)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all ${
                    spaceFilter === space
                      ? 'bg-bronze-500 text-teal-950 shadow-xs font-bold'
                      : 'bg-sand-100 text-teal-900 hover:bg-sand-200'
                  }`}
                >
                  {space}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Projects Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              onClick={() => onSelectProject(project)}
              className="bg-white rounded-3xl overflow-hidden border border-sand-300 shadow-soft hover:shadow-[0_24px_50px_-15px_rgba(8,46,59,0.18)] hover:-translate-y-2 transition-all duration-500 cursor-pointer flex flex-col group"
            >
              <div className="aspect-[4/3] w-full overflow-hidden relative image-sheen-container">
                <img
                  src={project.coverImage}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 group-hover:brightness-[1.03] transition-all duration-700 ease-out"
                />
                <div className="absolute top-3.5 left-3.5 z-10 bg-teal-900/85 backdrop-blur-md text-white text-[11px] font-semibold px-3 py-1 rounded-full border border-white/10 group-hover:bg-bronze-500 group-hover:text-teal-950 transition-colors duration-300">
                  {project.propertyType}
                </div>
                <div className="absolute bottom-3.5 right-3.5 z-10 bg-white/95 backdrop-blur-md text-teal-950 text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1 shadow-md">
                  <MapPin className="w-3 h-3 text-bronze-600" />
                  <span>{project.location}</span>
                </div>

                {/* Trendy Center Hover Reveal Pill */}
                <div className="absolute inset-0 bg-gradient-to-t from-teal-950/80 via-teal-950/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center p-4 z-10">
                  <span className="bg-white/95 backdrop-blur-md text-teal-950 text-xs font-bold px-4 py-2 rounded-full shadow-xl transform translate-y-3 group-hover:translate-y-0 transition-transform duration-300 flex items-center gap-2 border border-sand-200">
                    <Sparkles className="w-3.5 h-3.5 text-bronze-600 animate-spin" />
                    <span>View 7-Stage Story</span>
                  </span>
                </div>
              </div>

              <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-bronze-700">
                    <span>{project.style}</span>
                    <span className="text-teal-600 font-normal">{project.area}</span>
                  </div>
                  <h3 className="font-serif text-xl sm:text-2xl font-bold text-teal-950 group-hover:text-bronze-600 transition-colors duration-200">
                    {project.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-teal-800 line-clamp-2">
                    {project.tagline}
                  </p>
                </div>

                <div className="pt-4 border-t border-sand-200 flex items-center justify-between text-xs font-bold text-teal-950 group-hover:text-bronze-600">
                  <span className="flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-bronze-600" />
                    <span>View Project Story (7 Stages)</span>
                  </span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>


      {/* 4. PROJECT STORIES EXPLAINER BANNER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-teal-950 text-white rounded-3xl p-8 sm:p-12 lg:p-16 border border-teal-850 shadow-2xl relative overflow-hidden">
          <div className="max-w-3xl space-y-6">
            <span className="text-xs font-bold uppercase tracking-wider text-bronze-300 bg-teal-900 px-3.5 py-1 rounded-full border border-bronze-400/20">
              The Evolution
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-black text-white">
              Project Stories
            </h2>
            <p className="text-sand-200 text-sm sm:text-base leading-relaxed">
              We don't just want to show you what a finished space looks like. We want you to understand how it came together.
            </p>
            
            {/* The 7 Steps Pills */}
            <div className="pt-2 flex flex-wrap items-center gap-2 text-xs font-semibold">
              <span className="bg-teal-900 text-sand-100 px-3 py-1.5 rounded-lg border border-teal-800">Client Brief</span>
              <span className="text-bronze-400">→</span>
              <span className="bg-teal-900 text-sand-100 px-3 py-1.5 rounded-lg border border-teal-800">Space Planning</span>
              <span className="text-bronze-400">→</span>
              <span className="bg-teal-900 text-sand-100 px-3 py-1.5 rounded-lg border border-teal-800">Design Concept</span>
              <span className="text-bronze-400">→</span>
              <span className="bg-teal-900 text-sand-100 px-3 py-1.5 rounded-lg border border-teal-800">Materials</span>
              <span className="text-bronze-400">→</span>
              <span className="bg-teal-900 text-sand-100 px-3 py-1.5 rounded-lg border border-teal-800">3D Visualisation</span>
              <span className="text-bronze-400">→</span>
              <span className="bg-teal-900 text-sand-100 px-3 py-1.5 rounded-lg border border-teal-800">Execution</span>
              <span className="text-bronze-400">→</span>
              <span className="bg-bronze-500 text-teal-950 px-3 py-1.5 rounded-lg font-bold">Final Reveal</span>
            </div>

            <p className="text-xs text-sand-300 italic pt-1">
              Click on any project card above to view its complete 7-stage evolution breakdown.
            </p>
          </div>
        </div>
      </section>


      {/* 5. CTA: LOOKING FOR IDEAS FOR YOUR HOME? */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="bg-sand-100 rounded-3xl p-8 sm:p-12 border border-sand-300 shadow-soft max-w-4xl mx-auto space-y-6">
          <h2 className="font-serif text-3xl sm:text-4xl font-black text-teal-950">
            Looking for Ideas for Your Home?
          </h2>
          <p className="text-teal-900/80 text-base max-w-xl mx-auto">
            Explore our portfolio for inspiration, then talk to our designers about creating a space that works for you.
          </p>
          <button
            onClick={onOpenConsultation}
            className="px-8 py-3.5 rounded-full bg-bronze-500 hover:bg-bronze-400 text-teal-950 font-bold text-sm shadow-md hover:shadow-brand transition-all inline-flex items-center gap-2"
          >
            <span>Start Your Project</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>

    </div>
  );
};
