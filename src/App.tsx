import React, { useState, useEffect } from 'react';
import { PageId, Project, GalleryItem } from './types';
import { SEOHead } from './components/SEOHead';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { ConsultationModal } from './components/ConsultationModal';
import { SavedIdeasDrawer } from './components/SavedIdeasDrawer';
import { ProjectStoryModal } from './components/ProjectStoryModal';
import { FloatingContactBar } from './components/FloatingContactBar';

import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ServicesPage } from './pages/ServicesPage';
import { ProjectsPage } from './pages/ProjectsPage';
import { HowWeWorkPage } from './pages/HowWeWorkPage';
import { GalleryPage } from './pages/GalleryPage';
import { ContactPage } from './pages/ContactPage';

export function App() {
  // Sync page with URL hash for navigation & bookmarking
  const getPageFromHash = (): PageId => {
    const hash = window.location.hash.replace('#', '');
    const validPages: PageId[] = ['home', 'about', 'services', 'projects', 'how-we-work', 'gallery', 'contact'];
    return validPages.includes(hash as PageId) ? (hash as PageId) : 'home';
  };

  const [currentPage, setCurrentPage] = useState<PageId>(getPageFromHash);
  const [isConsultationOpen, setIsConsultationOpen] = useState(false);
  const [isSavedIdeasOpen, setIsSavedIdeasOpen] = useState(false);
  const [selectedProjectForStory, setSelectedProjectForStory] = useState<Project | null>(null);
  const [prefilledRequirement, setPrefilledRequirement] = useState<string | undefined>(undefined);

  // Persistent moodboard in localStorage
  const [savedIdeas, setSavedIdeas] = useState<GalleryItem[]>(() => {
    try {
      const stored = localStorage.getItem('dglv_saved_ideas');
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('dglv_saved_ideas', JSON.stringify(savedIdeas));
    } catch (e) {
      console.error('Failed to save ideas to localStorage', e);
    }
  }, [savedIdeas]);

  // Handle URL hash changes
  useEffect(() => {
    const handleHashChange = () => {
      setCurrentPage(getPageFromHash());
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handleNavigate = (page: PageId) => {
    setCurrentPage(page);
    window.location.hash = page;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleToggleSaveIdea = (item: GalleryItem) => {
    setSavedIdeas((prev) => {
      const exists = prev.some((i) => i.id === item.id);
      if (exists) {
        return prev.filter((i) => i.id !== item.id);
      } else {
        return [...prev, item];
      }
    });
  };

  const handleRemoveIdea = (id: string) => {
    setSavedIdeas((prev) => prev.filter((i) => i.id !== id));
  };

  const handleClearAllIdeas = () => {
    setSavedIdeas([]);
  };

  const handleOpenConsultationWithService = (requirement: string) => {
    setPrefilledRequirement(requirement);
    setIsConsultationOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F5] text-charcoal-800">
      {/* Dynamic SEO Meta Updater */}
      <SEOHead currentPage={currentPage} />

      {/* Header / Navbar */}
      <Navbar
        currentPage={currentPage}
        onNavigate={handleNavigate}
        savedIdeas={savedIdeas}
        onOpenSavedIdeas={() => setIsSavedIdeasOpen(true)}
        onOpenConsultation={() => {
          setPrefilledRequirement(undefined);
          setIsConsultationOpen(true);
        }}
      />

      {/* Main Page Content */}
      <main className="flex-1">
        {currentPage === 'home' && (
          <HomePage
            onNavigate={handleNavigate}
            onOpenConsultation={() => {
              setPrefilledRequirement(undefined);
              setIsConsultationOpen(true);
            }}
            onSelectProject={(proj) => setSelectedProjectForStory(proj)}
          />
        )}

        {currentPage === 'about' && (
          <AboutPage
            onNavigate={handleNavigate}
            onOpenConsultation={() => {
              setPrefilledRequirement(undefined);
              setIsConsultationOpen(true);
            }}
          />
        )}

        {currentPage === 'services' && (
          <ServicesPage
            onNavigate={handleNavigate}
            onOpenConsultation={() => {
              setPrefilledRequirement(undefined);
              setIsConsultationOpen(true);
            }}
            onSelectServiceRequirement={handleOpenConsultationWithService}
          />
        )}

        {currentPage === 'projects' && (
          <ProjectsPage
            onNavigate={handleNavigate}
            onOpenConsultation={() => {
              setPrefilledRequirement(undefined);
              setIsConsultationOpen(true);
            }}
            onSelectProject={(proj) => setSelectedProjectForStory(proj)}
          />
        )}

        {currentPage === 'how-we-work' && (
          <HowWeWorkPage
            onNavigate={handleNavigate}
            onOpenConsultation={() => {
              setPrefilledRequirement(undefined);
              setIsConsultationOpen(true);
            }}
          />
        )}

        {currentPage === 'gallery' && (
          <GalleryPage
            onNavigate={handleNavigate}
            onOpenConsultation={() => {
              setPrefilledRequirement(undefined);
              setIsConsultationOpen(true);
            }}
            savedIdeas={savedIdeas}
            onToggleSaveIdea={handleToggleSaveIdea}
          />
        )}

        {currentPage === 'contact' && (
          <ContactPage
            onNavigate={handleNavigate}
            savedIdeas={savedIdeas}
          />
        )}
      </main>

      {/* Floating Action Bar */}
      <FloatingContactBar
        onOpenConsultation={() => {
          setPrefilledRequirement(undefined);
          setIsConsultationOpen(true);
        }}
      />

      {/* Footer */}
      <Footer
        onNavigate={handleNavigate}
        onOpenConsultation={(prefill) => {
          setPrefilledRequirement(prefill);
          setIsConsultationOpen(true);
        }}
      />

      {/* Modals & Drawers */}
      <ConsultationModal
        isOpen={isConsultationOpen}
        onClose={() => setIsConsultationOpen(false)}
        savedIdeas={savedIdeas}
        prefilledRequirement={prefilledRequirement}
      />

      <SavedIdeasDrawer
        isOpen={isSavedIdeasOpen}
        onClose={() => setIsSavedIdeasOpen(false)}
        savedIdeas={savedIdeas}
        onRemoveIdea={handleRemoveIdea}
        onClearAll={handleClearAllIdeas}
        onOpenConsultationWithIdeas={() => setIsConsultationOpen(true)}
      />

      <ProjectStoryModal
        project={selectedProjectForStory}
        onClose={() => setSelectedProjectForStory(null)}
        onOpenConsultation={() => setIsConsultationOpen(true)}
      />
    </div>
  );
}

export default App;
