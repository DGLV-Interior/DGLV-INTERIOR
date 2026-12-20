export type PageId = 
  | 'home' 
  | 'about' 
  | 'services' 
  | 'projects' 
  | 'how-we-work' 
  | 'gallery' 
  | 'contact';

export interface ServiceDetail {
  id: string;
  title: string;
  category: string;
  shortDesc: string;
  fullDesc: string;
  bulletItems: string[];
  image: string;
  badge?: string;
  linkText?: string;
}

export interface ProjectStory {
  clientBrief: string;
  spacePlanning: string;
  designConcept: string;
  materials: string[];
  visualisation3D: string;
  executionNotes: string;
  finalReveal: string;
}

export interface Project {
  id: string;
  title: string;
  propertyType: 'Modern Apartments' | 'Family Homes' | 'Villas & Independent Homes' | 'Commercial Office';
  spaceCategory: 'Living Rooms' | 'Modular Kitchens' | 'Bedrooms' | 'Wardrobes' | 'Complete Homes';
  location: string; // e.g. "Jubilee Hills, Hyderabad"
  area: string; // e.g. "4,200 sq.ft."
  completionYear: string;
  style: 'Modern Luxury' | 'Contemporary Minimal' | 'Warm & Natural' | 'Warm Contemporary' | 'Sleek Executive';
  tagline: string;
  coverImage: string;
  galleryImages: string[];
  keyHighlights: string[];
  story: ProjectStory;
}

export interface GalleryItem {
  id: string;
  title: string;
  space: 'Living Room' | 'Modular Kitchen' | 'Bedroom' | 'Wardrobe & Storage' | 'Complete Home';
  style: 'Modern' | 'Contemporary' | 'Minimal' | 'Warm & Natural' | 'Luxury' | 'Functional';
  image: string;
  location: string;
  description: string;
  materials: string;
}

export interface ProcessStep {
  step: string;
  title: string;
  phase: string;
  phaseNum: number;
  timeline: string;
  tagline: string;
  shortDesc: string;
  details: string;
  image: string;
  icon: string;
  clientRole: string;
  dglvRole: string;
  deliverables: string[];
}

export interface ConsultationFormData {
  fullName: string;
  phone: string;
  email: string;
  location: string;
  propertyType: string;
  approxArea: string;
  requirements: string[];
  estimatedBudget: string;
  preferredStartDate: string;
  message?: string;
  savedIdeas?: GalleryItem[];
}
