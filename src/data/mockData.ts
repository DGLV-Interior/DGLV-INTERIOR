import { Project, GalleryItem, ServiceDetail, ProcessStep } from '../types';

export const SEO_METADATA = {
  home: {
    title: 'Interior Designers in Hyderabad | Home Interiors & Turnkey Solutions | DGLV',
    description: 'DGLV Interior Design offers modern home interiors, modular kitchens, wardrobes, villas and office interiors in Hyderabad. Explore our projects and book a consultation.',
  },
  about: {
    title: 'About DGLV Interior Design | Hyderabad Interior Designers',
    description: 'Learn about DGLV Interior Design, a Hyderabad-based interior design company creating functional, modern and personalised residential and commercial spaces.',
  },
  services: {
    title: 'Interior Design Services in Hyderabad | Modular Kitchen, Wardrobe & Home Interiors',
    description: "Explore DGLV's interior design services in Hyderabad including complete home interiors, modular kitchens, wardrobes, living rooms, bedrooms, ceilings, lighting and office interiors.",
  },
  projects: {
    title: 'Interior Design Projects in Hyderabad | DGLV Portfolio',
    description: 'Explore DGLV Interior Design projects in Hyderabad including modern apartments, luxury homes, villas, modular kitchens, bedrooms and complete home interiors.',
  },
  'how-we-work': {
    title: 'Interior Design Process in Hyderabad | How DGLV Works',
    description: 'Discover how DGLV Interior Design plans and executes home interiors in Hyderabad—from consultation and space planning to design, execution and final handover.',
  },
  gallery: {
    title: 'Interior Design Gallery Hyderabad | Home Interiors & Modular Kitchens | DGLV',
    description: 'Browse DGLV Interior Design\'s gallery of modern living rooms, bedrooms, modular kitchens, wardrobes, villas and complete home interiors in Hyderabad.',
  },
  contact: {
    title: 'Contact DGLV Interior Design | Interior Designers in Hyderabad',
    description: 'Contact DGLV Interior Design for home interiors, modular kitchens, wardrobes, villas and office interiors in Hyderabad. Book a consultation for your project.',
  },
};

export const SERVICES_DATA: ServiceDetail[] = [
  {
    id: 'full-home',
    title: 'Full Home Interior Design',
    category: 'Residential',
    shortDesc: 'Complete interior design solutions for apartments, independent homes and villas.',
    fullDesc: 'Create a coordinated interior across every room of your home. We balance architecture, lighting, and functional ergonomics to give your Hyderabad residence an effortless sense of cohesion and serenity.',
    bulletItems: [
      'Living room design',
      'Bedroom interiors',
      'Modular kitchen',
      'Wardrobes',
      'TV units',
      'Storage solutions',
      'Pooja units',
      'Study areas',
      'False ceilings',
      'Lighting',
      'Wall finishes',
      'Furniture and decor'
    ],
    image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80',
    badge: 'Signature Turnkey',
    linkText: 'Explore Full Home Interiors'
  },
  {
    id: 'modular-kitchen',
    title: 'Modular Kitchen Design',
    category: 'Kitchens',
    shortDesc: 'Functional and stylish kitchens designed for efficient storage, easy movement and everyday cooking.',
    fullDesc: 'Your kitchen should work as beautifully as it looks. We design modular kitchens around your cooking habits, storage requirements, available space and preferred style with German hardware and waterproof materials.',
    bulletItems: [
      'L-shaped kitchens',
      'U-shaped kitchens',
      'Parallel kitchens',
      'Straight kitchens',
      'Island kitchens',
      'Tall storage units',
      'Overhead cabinets',
      'Drawer systems',
      'Pantry storage',
      'Appliance integration'
    ],
    image: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=1200&q=80',
    badge: 'Popular',
    linkText: 'Explore Modular Kitchens'
  },
  {
    id: 'wardrobes-storage',
    title: 'Wardrobes & Storage',
    category: 'Storage',
    shortDesc: 'Custom-designed wardrobes and storage solutions that maximise space while maintaining a clean look.',
    fullDesc: 'Smart storage can transform the way a home feels. DGLV designs customised wardrobes and storage solutions that make efficient use of available space while maintaining a clean and contemporary appearance.',
    bulletItems: [
      'Walk-in wardrobes',
      'Floor-to-ceiling sliding wardrobes',
      'Hinged door wardrobes with profile handles',
      'Lacquer glass & tinted fluted glass shutters',
      'Zoned accessories & jewellery trays',
      'Integrated sensor warm LED lighting',
      'Bespoke shoe cabinets & concealed vanity',
      'Loft storage optimization'
    ],
    image: 'https://images.unsplash.com/photo-1558997519-83ea9252edf8?auto=format&fit=crop&w=1200&q=80',
    linkText: 'Explore Wardrobes & Storage'
  },
  {
    id: 'living-room',
    title: 'Living Room Interiors',
    category: 'Living',
    shortDesc: 'Comfortable, elegant living spaces with thoughtfully planned furniture, lighting, storage and finishes.',
    fullDesc: 'Create a living room that feels welcoming, comfortable and visually balanced. We design TV units, storage, furniture layouts, lighting, wall treatments and other elements to create a cohesive living space.',
    bulletItems: [
      'Floating marble & fluted TV consoles',
      'Bespoke spatial furniture layout planning',
      'Curated acoustic panelling & accent walls',
      'Architectural warm cove & track lighting',
      'Concealed bar units & display shelving',
      'Custom stone & veneer coffee tables',
      'Integration with dining & foyer spaces'
    ],
    image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=80',
    linkText: 'Explore Living Rooms'
  },
  {
    id: 'bedroom-interiors',
    title: 'Bedroom Interiors',
    category: 'Bedrooms',
    shortDesc: 'Personalised bedrooms designed for comfort, relaxation and practical storage.',
    fullDesc: 'Your bedroom should be your most comfortable space. We create personalised bedroom interiors with practical storage, wardrobes, dressing areas, beds, lighting and finishes suited to your style.',
    bulletItems: [
      'Master suite space planning',
      'Upholstered bedheads & integrated bedside tables',
      'Concealed & walk-through dressing areas',
      'Reading lights & mood-shifting lighting circuits',
      'Child-safe kids bedrooms with study zones',
      'Senior-friendly ergonomic guest bedrooms',
      'Warm natural wooden textures & soft textiles'
    ],
    image: 'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1200&q=80',
    linkText: 'Explore Bedroom Interiors'
  },
  {
    id: 'office-interiors',
    title: 'Office Interiors',
    category: 'Commercial',
    shortDesc: 'Professional and functional office environments designed to support productivity and your brand identity.',
    fullDesc: 'Create workspaces that support productivity while reflecting your company\'s identity. Our office interior solutions include space planning, workstations, storage, reception areas, meeting spaces, lighting and finishing elements.',
    bulletItems: [
      'Executive cabins & boardrooms',
      'Collaborative acoustic breakout zones',
      'Ergonomic workstation clusters',
      'Corporate reception & brand focal walls',
      'Server room & cable management solutions',
      'Modern cafeteria & lounge design',
      'Energy-efficient glare-free commercial lighting'
    ],
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80',
    linkText: 'Explore Office Interiors'
  },
  {
    id: 'ceiling-lighting',
    title: 'False Ceiling & Lighting',
    category: 'Architectural',
    shortDesc: 'Lighting can completely change the character of an interior.',
    fullDesc: 'We plan false ceilings and lighting solutions that complement the architecture, furniture and overall design concept. From subtle perimeter cove lighting to statement magnetic track lights, every layer is calibrated.',
    bulletItems: [
      'Gypsum plasterboard minimal ceilings',
      'Magnetic linear track systems',
      'Anti-glare architectural recessed downlights',
      'Indirect 3000K warm ambient cove lighting',
      'Acoustic wooden slatted rafters',
      'Custom chandelier & pendant installations',
      'Smart home automation lighting controls'
    ],
    image: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=80',
    linkText: 'Explore Lighting & Ceilings'
  },
  {
    id: 'turnkey-interiors',
    title: 'Turnkey Interior Solutions',
    category: 'End-to-End',
    shortDesc: 'Complete solution bringing multiple interior requirements together under one coordinated project.',
    fullDesc: 'For clients looking for a complete solution, our turnkey approach brings multiple interior requirements together under one coordinated project. From design planning to execution and finishing, we work towards delivering a cohesive final space.',
    bulletItems: [
      'Single-point project manager & dedicated site supervisor',
      'End-to-end civil, plumbing, electrical & HVAC works',
      'Factory-precision modular joinery & custom carpentry',
      'Premium Italian marble laying & polish',
      'Comprehensive vendor coordination & transparent BOQ',
      'Timely milestone-based tracking with weekly photo updates',
      'Deep cleaning & ready-to-move-in handover'
    ],
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
    badge: 'Zero Stress',
    linkText: 'Explore Turnkey Solutions'
  }
];

export const WORK_PROCESS_STEPS: ProcessStep[] = [
  {
    step: '01',
    title: 'Consultation & Client Brief',
    phase: 'Discovery & Architecture',
    phaseNum: 1,
    timeline: 'Days 1 – 4',
    tagline: 'Aligning vision, family lifestyle & budget roadmap',
    shortDesc: 'Every project begins with a conversation. We understand your requirements, lifestyle, design preferences, expectations and overall project goals.',
    details: 'During this first session (in-person at our Hyderabad studio or virtual), we sit together with your floor plan. We discuss family routines, functional needs, storage expectations, design aesthetics you love, and your target budget and timeline.',
    icon: 'MessageSquare',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
    clientRole: 'Share floor plans, family preferences, lifestyle routines and target investment range.',
    dglvRole: 'Conduct structured briefing questionnaire, preliminary scope zoning, and deliver feasibility roadmap.',
    deliverables: ['Lifestyle & preference questionnaire', 'Project scope alignment', 'Preliminary budget roadmap']
  },
  {
    step: '02',
    title: 'Site Visit & Precision Measurements',
    phase: 'Discovery & Architecture',
    phaseNum: 1,
    timeline: 'Days 5 – 8',
    tagline: 'Laser-accurate digital survey of structural & spatial realities',
    shortDesc: 'We study the space and take the measurements required for planning. This helps us understand the possibilities and practical requirements of your project.',
    details: 'Our technical team visits your property in Hyderabad equipped with digital laser measuring tools. We verify structural columns, beam drops, plumbing shafts, electrical entry points, and natural sunlight orientation.',
    icon: 'Ruler',
    image: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1200&q=80',
    clientRole: 'Provide site access permissions to the apartment society or villa development.',
    dglvRole: 'Perform millimeter-accurate laser scanning, column/beam verification, and services auditing.',
    deliverables: ['Precision as-built digital floor plan', 'Site condition inspection log', 'Sunlight & ventilation analysis']
  },
  {
    step: '03',
    title: 'Ergonomic Space Planning',
    phase: 'Discovery & Architecture',
    phaseNum: 1,
    timeline: 'Week 2',
    tagline: 'Designing effortless human circulation, zoning & intelligent storage',
    shortDesc: 'Before selecting finishes, we focus on how the space should function. We plan layouts, movement, storage and room requirements to create a practical foundation for the design.',
    details: 'Great interiors start with effortless flow. We create 2D zoning layouts optimizing human ergonomics, walking passages, conversational seating, and intelligent storage density before touching decorative surfaces.',
    icon: 'Layout',
    image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=80',
    clientRole: 'Review 2D space layouts, discuss family circulation patterns, and approve zoning plan.',
    dglvRole: 'Engineer ergonomic furniture plans, clearance zones, and customized storage distribution maps.',
    deliverables: ['Detailed 2D furniture layouts', 'Ergonomic circulation maps', 'Storage allocation chart']
  },
  {
    step: '04',
    title: '3D Design Development',
    phase: 'Concept & Specification',
    phaseNum: 2,
    timeline: 'Weeks 3 – 4',
    tagline: 'Hyper-realistic visualisations with day & night lighting scenes',
    shortDesc: 'Once the planning is established, we develop the visual direction with concepts, layouts, 3D visualisations, colour palettes, material selections, and lighting concepts.',
    details: 'We build photo-realistic 3D visualisations of your actual rooms. You see how textures, Italian marble, customized veneers, wall mouldings, and architectural lighting interact under day and night lighting conditions.',
    icon: 'Palette',
    image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80',
    clientRole: 'Explore 3D renders, share feedback on visual ambience, and fine-tune aesthetics.',
    dglvRole: 'Render photorealistic 3D perspectives, design false ceilings, and engineer lighting circuits.',
    deliverables: ['Photorealistic 3D render views', 'Curated physical material moodboards', 'Lighting & false ceiling layouts']
  },
  {
    step: '05',
    title: 'Design & Material Finalisation',
    phase: 'Concept & Specification',
    phaseNum: 2,
    timeline: 'Week 5',
    tagline: 'Tactile studio session & 100% transparent itemised BOQ signoff',
    shortDesc: 'We refine the design based on your feedback and finalise the required materials, finishes and specifications. The goal is to make important decisions clear before execution begins.',
    details: 'We touch and feel physical material samples at our experience studio—touching laminates, quartz, hardware mechanisms, fabric swatches, and veneer finishes. Every single line item in the BOQ is priced with 100% transparency.',
    icon: 'CheckSquare',
    image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=1200&q=80',
    clientRole: 'Touch physical swatches at studio, approve finishes, and review transparent itemised BOQ.',
    dglvRole: 'Prepare physical sample boards, calculate fixed BOQ line-items, and freeze execution drawings.',
    deliverables: ['Material swatch selection approval', 'Comprehensive line-item BOQ with clear timelines', 'Final approved shop drawings']
  },
  {
    step: '06',
    title: 'Precision Factory & Site Execution',
    phase: 'Precision Build & Handover',
    phaseNum: 3,
    timeline: 'Weeks 6 – 10',
    tagline: 'Computer-controlled modular fabrication & supervised civil works',
    shortDesc: 'The approved design moves into execution. Our team coordinates the required work and focuses on quality, accuracy and finishing throughout the project.',
    details: 'Our precision modular manufacturing takes place in state-of-the-art facilities while our on-site team executes civil, electrical, plumbing, and ceiling works. A dedicated DGLV project manager monitors quality and shares weekly progress logs.',
    icon: 'Hammer',
    image: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=1200&q=80',
    clientRole: 'Track milestone photos and weekly video updates via dedicated WhatsApp concierge.',
    dglvRole: 'Supervise on-site civil works, manage factory CNC modular cabinetry, and inspect edge banding.',
    deliverables: ['Dedicated site engineer supervision', 'Factory-built modular cabinetry installation', 'Weekly milestone photo reports']
  },
  {
    step: '07',
    title: 'Final 75-Point Audit & Handover',
    phase: 'Precision Build & Handover',
    phaseNum: 3,
    timeline: 'Final Week',
    tagline: 'Rigorous snagging clearance, industrial cleaning & move-in keys',
    shortDesc: 'Before completion, we review the finished work and address the final details. Once the project is complete, your space is ready for you to experience.',
    details: 'Our rigorous 75-point snagging audit tests every drawer slide, soft-close hinge, electrical circuit, and paint finish. After deep industrial cleaning, we hand you your keys along with comprehensive warranty documents.',
    icon: 'Key',
    image: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1200&q=80',
    clientRole: 'Complete final joint walkthrough, inspect finished craftsmanship, and accept move-in keys.',
    dglvRole: 'Execute 75-point audit check, perform deep clean, issue 10-year warranty, and deliver care kit.',
    deliverables: ['75-point quality audit clearance', '10-year warranty certificate & maintenance guide', 'Deep cleaned, move-in ready home']
  }
];

export const PROCESS_GUARANTEES = [
  {
    title: 'Fixed-Price Guarantee',
    highlight: '0% Cost Creep',
    description: 'Every line item is frozen before factory production starts. No surprise invoices or unexpected add-ons midway.',
    icon: 'ShieldCheck'
  },
  {
    title: 'Timeline Commitment',
    highlight: '45–60 Days Delivery',
    description: 'Structured scheduling and parallel factory manufacturing ensure on-time handover for your Hyderabad home.',
    icon: 'Clock'
  },
  {
    title: 'Certified Materials',
    highlight: 'Grade-A Factory Spec',
    description: 'Only genuine Action TESA HDHMR, Merino/Greenlam laminates, and German Blum/Hettich hardware.',
    icon: 'Sparkles'
  },
  {
    title: 'Warranty & Aftercare',
    highlight: '10-Year Cabinetry Cover',
    description: 'Comprehensive written warranty with dedicated post-handover maintenance and service support.',
    icon: 'Award'
  }
];

export const PROCESS_FAQS = [
  {
    question: 'How long does the entire interior design and execution journey take?',
    answer: 'For a standard 3BHK or 4BHK apartment in Hyderabad, the design phase (Consultation to BOQ finalisation) typically takes 3 to 4 weeks. Once design and materials are signed off, modular manufacturing and on-site execution take approximately 45 to 60 days. Villas or extensive civil works may require 75 to 90 days.'
  },
  {
    question: 'Can we customize materials, colours, and hardware midway through the process?',
    answer: 'Yes! Step 04 (3D Design) and Step 05 (Material Finalisation) are dedicated entirely to exploring, comparing, and modifying surfaces, swatches, and configurations. We freeze all specifications together before factory fabrication begins in Step 06 to guarantee zero delay or unexpected cost variance.'
  },
  {
    question: 'Do you manage civil, electrical, false ceiling, and painting, or only modular woodwork?',
    answer: 'We provide end-to-end turnkey interior solutions. Our comprehensive service includes civil modifications, false ceilings, architectural lighting, electrical cabling, plumbing relocation, wall treatments, painting, premium stone countertops, and full modular carpentry.'
  },
  {
    question: 'How do you keep us updated if we are busy working or NRI clients living outside Hyderabad?',
    answer: 'Every project is assigned a Dedicated Project Manager and Site Engineer. We establish a private WhatsApp Concierge channel where you receive high-definition photo and video logs every Saturday, detailing completed milestones and site progress.'
  },
  {
    question: 'What is DGLV’s payment milestone structure?',
    answer: 'Payments are linked directly to verifiable progress stages: 10% on design booking, 40% on 3D design & BOQ finalisation before factory production, 40% on material delivery to your site, and the remaining 10% on successful completion of the 75-point snag audit and handover.'
  }
];

export const PROJECTS_DATA: Project[] = [
  {
    id: 'jubilee-hills-luxury-villa',
    title: 'The Courtyard Villa at Jubilee Hills',
    propertyType: 'Villas & Independent Homes',
    spaceCategory: 'Complete Homes',
    location: 'Jubilee Hills, Hyderabad',
    area: '5,800 sq.ft.',
    completionYear: '2025',
    style: 'Modern Luxury',
    tagline: 'Warm travertine, fluted Italian walnut, and serene courtyard sightlines.',
    coverImage: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=80'
    ],
    keyHighlights: [
      'Double-height living room with 22-foot travertine stone wall',
      'Italian island modular kitchen with integrated Sub-Zero appliances',
      'Master bedroom with walk-in wardrobe and ambient cove lighting',
      'Custom pooja mandir crafted in teak with backlit onyx stone'
    ],
    story: {
      clientBrief: 'A multi-generational family wanted a calm, timeless retreat with generous natural light, seamless indoor-outdoor transitions to their private courtyard, and ample concealed storage.',
      spacePlanning: 'We reconfigured the ground floor to create an open visual axis from the entrance foyer through the formal living area into the green courtyard, keeping service quarters discreet.',
      designConcept: 'Understated Modern Luxury: balancing warm tactile neutrals like beige travertine stone, smoked oak veneers, brushed brass accents, and bouclé fabrics.',
      materials: [
        'Roman Travertine stone cladding',
        'Smoked European Oak veneer with matte polyurethane',
        'Caesarstone Calacatta quartz countertops',
        'Hafele soft-close hardware & Blum tandem drawers',
        'Brushed champagne brass profile trims'
      ],
      visualisation3D: 'We created comprehensive 3D visualisations focusing on the double-height living room lighting and kitchen island workflow, allowing the client to select light temperatures beforehand.',
      executionNotes: 'Executed over a 90-day timeline. Precise alignment of large format 1200x2400mm tiles and factory-finished cabinetry ensured flawless joins without visible fasteners.',
      finalReveal: 'Delivered 5 days ahead of schedule. The clients were moved to tears seeing how their vision of an airy, welcoming family sanctuary came alive with warmth and effortless luxury.'
    }
  },
  {
    id: 'financial-district-modern-3bhk',
    title: 'The Sky Sanctuary at Financial District',
    propertyType: 'Modern Apartments',
    spaceCategory: 'Living Rooms',
    location: 'Nanakramguda / Financial District, Hyderabad',
    area: '2,650 sq.ft.',
    completionYear: '2025',
    style: 'Contemporary Minimal',
    tagline: 'Sleek geometric lines, hidden storage, and panoramic high-rise skyline views.',
    coverImage: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1558997519-83ea9252edf8?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1507089947368-19c1da9775ae?auto=format&fit=crop&w=1200&q=80'
    ],
    keyHighlights: [
      'Seamless fluted panel wall with concealed master bedroom door',
      'Minimalist floating TV unit with ambient LED rim lighting',
      'Compact breakfast counter integrating with living-dining axis',
      'Acoustic study room with ergonomic dual workstations'
    ],
    story: {
      clientBrief: 'Young tech executives desiring a clutter-free, serene apartment after long workdays, with an integrated home office and smart lighting scenes.',
      spacePlanning: 'We eliminated visual clutter by turning a long blank hallway into continuous fluted storage that flush-mounts doors to the guest rooms and powder bathroom.',
      designConcept: 'Monochrome Warmth: Soft greige walls, charcoal matte profiles, muted oak cabinetry, and warm 3000K recessed lighting.',
      materials: [
        'Anti-scratch super-matte acrylic laminates (Fenix finish)',
        'Custom fluted charcoal wood panelling',
        'Kalinga Stone engineered marble flooring',
        'Magnetic recessed low-glare ceiling track lights'
      ],
      visualisation3D: 'Full 360-degree virtual tour of the living-dining space was shared, fine-tuning the placement of the curved sofa and dining suspension lamp.',
      executionNotes: 'Civil changes completed within 12 days, followed by modular assembly with zero site dust thanks to off-site CNC precision manufacturing.',
      finalReveal: 'A sleek, peaceful home perched high above the Financial District, providing the ultimate peaceful sanctuary with intuitive smart lighting.'
    }
  },
  {
    id: 'kokapet-luxury-penthouse',
    title: 'The Golden Crest Penthouse at Kokapet',
    propertyType: 'Modern Apartments',
    spaceCategory: 'Modular Kitchens',
    location: 'Kokapet, Hyderabad',
    area: '4,100 sq.ft.',
    completionYear: '2024',
    style: 'Modern Luxury',
    tagline: 'Bespoke marble island, glass walk-in wardrobe, and warm natural lighting.',
    coverImage: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=1200&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1200&q=80'
    ],
    keyHighlights: [
      'Dual parallel kitchen with wet and dry zones',
      'Waterfall Statuario marble breakfast bar',
      'Automated servo-drive overhead touch cabinetry',
      'Custom spice pull-outs and deep pantry larder'
    ],
    story: {
      clientBrief: 'The homeowner loves gourmet cooking and entertaining guests. They required a showcase dry kitchen with an island alongside a heavy-duty concealed wet kitchen.',
      spacePlanning: 'We dedicated 280 sq.ft. to the culinary hub, creating a seamless connection between the kitchen island and the 8-seater dining table.',
      designConcept: 'Italian Sophistication: Cashmere grey lacquer cabinets paired with golden Statuario quartz and brushed champagne gola profiles.',
      materials: [
        'Polyurethane matte lacquered shutters',
        'Statuario quartz with 20mm waterfall edges',
        'Blum Aventos HF bi-fold lift systems',
        'Integrated Bosch black-glass induction & chimney'
      ],
      visualisation3D: 'Modeled multiple countertop stone options until the client settled on the gold-veined Statuario.',
      executionNotes: 'Special attention paid to thermal ventilation, anti-termite marine plywood carcass, and heavy-duty concealed drawer runners.',
      finalReveal: 'An entertainer’s paradise where the client frequently hosts weekend dinners, praised by all guests for its ergonomic perfection.'
    }
  },
  {
    id: 'gachibowli-contemporary-family-home',
    title: 'The Harmonious Abode at Gachibowli',
    propertyType: 'Family Homes',
    spaceCategory: 'Bedrooms',
    location: 'Gachibowli, Hyderabad',
    area: '3,400 sq.ft.',
    completionYear: '2024',
    style: 'Warm & Natural',
    tagline: 'Warm earth tones, child-friendly spaces, and customized storage solutions.',
    coverImage: 'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1200&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1558997519-83ea9252edf8?auto=format&fit=crop&w=1200&q=80'
    ],
    keyHighlights: [
      'Master bedroom with cushioned fluted headboard wall',
      'Daughter\'s bedroom with pastel study nook and arched shelving',
      'Extensive floor-to-ceiling wardrobes with hidden jewelry safe',
      'Warm indirect perimeter cove false ceiling'
    ],
    story: {
      clientBrief: 'A couple with two growing children needed an organized, durable home with dedicated study areas, ample wardrobe space, and warm family gathering zones.',
      spacePlanning: 'We prioritized privacy and acoustics between the master suite and the children\'s wing while keeping the family lounge open and conversational.',
      designConcept: 'Warm & Natural: Soft linen textures, warm honey birch veneer, terracotta accents, and rounded child-safe corner details.',
      materials: [
        'Natural Birch and Ash veneer with water-based PU',
        'Stain-resistant performance velvet upholstery',
        'E0-grade low-emission certified ply core',
        'Dimmable Philips warm recessed spotlights'
      ],
      visualisation3D: 'Interactive 3D views of the children’s study zone were created to ensure adequate natural daylight and monitor glare reduction.',
      executionNotes: 'Fabrication completed in 40 days. Every edge was rounded with 2mm PVC edge-banding for safety and long-term durability.',
      finalReveal: 'A deeply comfortable, warm home where every family member has their own quiet sanctuary and functional storage.'
    }
  },
  {
    id: 'hitec-city-tech-office',
    title: 'InnoHub Headquarters at Hitec City',
    propertyType: 'Commercial Office',
    spaceCategory: 'Complete Homes',
    location: 'Hitec City, Hyderabad',
    area: '6,500 sq.ft.',
    completionYear: '2025',
    style: 'Sleek Executive',
    tagline: 'Collaborative acoustic pods, executive boardrooms, and biophilic branding.',
    coverImage: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=1200&q=80'
    ],
    keyHighlights: [
      '60-seater ergonomic workstation floor with cable management',
      'Soundproof phone booths and 12-person glass boardroom',
      'Living biophilic plant wall in the reception lounge',
      'Industrial-chic exposed ceilings with acoustic baffles'
    ],
    story: {
      clientBrief: 'A fast-growing fintech company required an energetic workspace that balances quiet focus areas with dynamic collaborative team zones.',
      spacePlanning: 'We zoned the floor into High-Energy (reception, cafe, brainstorm arena) and Deep-Work (workstations, phone booths, executive cabins) with acoustic buffering.',
      designConcept: 'Biophilic Industrial: Exposed charcoal ducting softened by light oak slats, acoustic felt baffles, and vibrant living moss planters.',
      materials: [
        'Recycled PET acoustic felt panels',
        'Commercial grade heavy-traffic vinyl flooring',
        'Double-glazed acoustic glass partitions with black anodized frames',
        'High-CRI anti-glare linear architectural luminaires'
      ],
      visualisation3D: 'Rendered detailed lighting distribution models to guarantee 500 Lux desk illumination without screen reflections.',
      executionNotes: 'Fast-track execution delivered in 45 days over nights and weekends to comply with IT park operational guidelines.',
      finalReveal: 'The client reported an immediate 20% boost in team attendance and multiple commendations from visiting international investors.'
    }
  },
  {
    id: 'banjara-hills-heritage-contemporary-home',
    title: 'The Manor at Banjara Hills',
    propertyType: 'Villas & Independent Homes',
    spaceCategory: 'Wardrobes',
    location: 'Banjara Hills, Hyderabad',
    area: '4,800 sq.ft.',
    completionYear: '2024',
    style: 'Modern Luxury',
    tagline: 'Walk-in master closet, fluted glass shutters, and bespoke leather handles.',
    coverImage: 'https://images.unsplash.com/photo-1558997519-83ea9252edf8?auto=format&fit=crop&w=1200&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1200&q=80'
    ],
    keyHighlights: [
      'Floor-to-ceiling bronze tinted fluted glass wardrobes',
      'Center island with velvet-lined watch and jewelry vitrine',
      'Integrated touch-sensor edge lighting in every wardrobe bay',
      'Concealed digital biometric locking security drawer'
    ],
    story: {
      clientBrief: 'The homeowner required a boutique-hotel style walk-in dressing room with specialized compartments for luxury watches, designer bags, and ethnic attire.',
      spacePlanning: 'We transformed an adjoining room into an expansive 180 sq.ft. private dressing suite with 360-degree mirrors and a central display island.',
      designConcept: 'Haute Horlogerie & Fashion: Bronze tinted glass, espresso wood grain, and warm velvet inserts.',
      materials: [
        'Anodized brushed bronze aluminum slim profiles',
        '8mm toughened tinted fluted glass',
        'Italian saddle leather wrapped handles',
        'Integrated micro-switch LED shelf lights'
      ],
      visualisation3D: 'Full CAD joinery mockups were created to test watch winder integration and tie/belt drawer ergonomics.',
      executionNotes: 'Specialist glass fitters installed the vibration-damped glass panels with zero deflection.',
      finalReveal: 'A showstopping private wardrobe suite providing a daily luxury boutique dressing experience.'
    }
  }
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-1',
    title: 'Curved Bouclé Living Room',
    space: 'Living Room',
    style: 'Contemporary',
    image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80',
    location: 'Jubilee Hills, Hyderabad',
    description: 'Bespoke curved sofa, travertine stone coffee table, and fluted panel wall with concealed warm lighting.',
    materials: 'Travertine stone, Smoked Oak, Bouclé fabric, Brass accents'
  },
  {
    id: 'gal-2',
    title: 'Minimalist Charcoal Kitchen Island',
    space: 'Modular Kitchen',
    style: 'Modern',
    image: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=1200&q=80',
    location: 'Kokapet, Hyderabad',
    description: 'Matte black anti-fingerprint cabinetry, waterfall quartz island, and integrated appliance garage.',
    materials: 'Fenix NTM acrylic, Calacatta Gold quartz, Hafele lift systems'
  },
  {
    id: 'gal-3',
    title: 'Master Suite with Fluted Wood Panelling',
    space: 'Bedroom',
    style: 'Warm & Natural',
    image: 'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1200&q=80',
    location: 'Banjara Hills, Hyderabad',
    description: 'Acoustic fluted headboard, floating marble nightstands, and mood-adaptive cove ceiling.',
    materials: 'Natural Teak veneer, Performance linen, Brushed champagne brass'
  },
  {
    id: 'gal-4',
    title: 'Bronze Glass Walk-in Wardrobe',
    space: 'Wardrobe & Storage',
    style: 'Luxury',
    image: 'https://images.unsplash.com/photo-1558997519-83ea9252edf8?auto=format&fit=crop&w=1200&q=80',
    location: 'Financial District, Hyderabad',
    description: 'Full-height bronze tinted glass shutters with integrated micro-LED shelf illumination and center island.',
    materials: 'Tinted fluted glass, Anodized aluminum, Velvet organizers'
  },
  {
    id: 'gal-5',
    title: 'Open Concept High-Rise Living & Dining',
    space: 'Complete Home',
    style: 'Contemporary',
    image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80',
    location: 'Hitec City, Hyderabad',
    description: 'Seamless flow from formal seating to dining, framed by panoramic city views and warm wooden floors.',
    materials: 'Italian marble, Engineered walnut flooring, Magnetic track lights'
  },
  {
    id: 'gal-6',
    title: 'Japandi Minimal Living Lounge',
    space: 'Living Room',
    style: 'Minimal',
    image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=80',
    location: 'Gachibowli, Hyderabad',
    description: 'Low-profile seating, micro-cement walls, warm rattan accents, and diffused paper pendant lighting.',
    materials: 'Micro-cement lime wash, Natural Ash wood, Textured linen'
  },
  {
    id: 'gal-7',
    title: 'Parallel Chef\'s Modular Kitchen',
    space: 'Modular Kitchen',
    style: 'Functional',
    image: 'https://images.unsplash.com/photo-1507089947368-19c1da9775ae?auto=format&fit=crop&w=1200&q=80',
    location: 'Tellapur, Hyderabad',
    description: 'Ergonomic work triangle with dual sink zones, spice carousel pull-outs, and wipe-clean quartz backsplash.',
    materials: 'Marine grade BWP ply, High-gloss acrylic, Blum tandembox'
  },
  {
    id: 'gal-8',
    title: 'Cozy Guest Bedroom with Study Alcove',
    space: 'Bedroom',
    style: 'Functional',
    image: 'https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?auto=format&fit=crop&w=1200&q=80',
    location: 'Kondapur, Hyderabad',
    description: 'Integrated wardrobe and floating desk unit with book shelving, maximizing compact room footprint.',
    materials: 'Warm Cashmere laminate, Solid oak edging, Warm LED strip'
  },
  {
    id: 'gal-9',
    title: 'Executive Reception & Boardroom',
    space: 'Complete Home',
    style: 'Modern',
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80',
    location: 'Madhapur, Hyderabad',
    description: 'Architectural fluted wood entrance, acoustic glass boardroom, and custom reception counter.',
    materials: 'Acoustic PET baffles, Statuario quartz, Black aluminum frames'
  },
  {
    id: 'gal-10',
    title: 'L-Shaped Scandi Modular Kitchen',
    space: 'Modular Kitchen',
    style: 'Warm & Natural',
    image: 'https://images.unsplash.com/photo-1556912178-8f4c34277fa6?auto=format&fit=crop&w=1200&q=80',
    location: 'Manikonda, Hyderabad',
    description: 'Warm light oak overhead cabinets combined with warm off-white bottom drawers and subway backsplash.',
    materials: 'Synchronized woodgrain laminate, Composite quartz, Brass knobs'
  },
  {
    id: 'gal-11',
    title: 'Sliding Mirror Wardrobe with Loft Storage',
    space: 'Wardrobe & Storage',
    style: 'Minimal',
    image: 'https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&w=1200&q=80',
    location: 'Narsingi, Hyderabad',
    description: 'Space-saving sliding doors with full-length bronze mirror inserts that double the visual size of the room.',
    materials: 'Bronze mirror, Soft-closing slider track, MDF PU finish'
  },
  {
    id: 'gal-12',
    title: 'Villa Master Bedroom with Private Balcony View',
    space: 'Bedroom',
    style: 'Luxury',
    image: 'https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?auto=format&fit=crop&w=1200&q=80',
    location: 'Jubilee Hills, Hyderabad',
    description: 'Custom king platform bed, fluted marble backdrop, silk drapery, and designer pendant fixtures.',
    materials: 'Imported marble cladding, Suede fabric, Dimmable 2700K lighting'
  }
];

export const HYDERABAD_AREAS = [
  'Jubilee Hills',
  'Banjara Hills',
  'Financial District',
  'Gachibowli',
  'Hitec City',
  'Kokapet',
  'Kondapur',
  'Madhapur',
  'Tellapur',
  'Manikonda',
  'Narsingi',
  'Secunderabad',
  'Miyapur',
  'Kukatpally',
  'Other Area in Hyderabad'
];

export const PROPERTY_TYPES = [
  '2BHK Apartment',
  '3BHK Apartment',
  '4BHK Apartment',
  'Independent Villa / Duplex',
  'Commercial Office / Workspace',
  'Other'
];

export const INTERIOR_REQUIREMENTS = [
  'Full Home Interiors',
  'Modular Kitchen',
  'Wardrobes & Storage',
  'Living Room Interiors',
  'Bedroom Interiors',
  'Office Interiors',
  'False Ceiling & Lighting',
  'Complete Turnkey Execution'
];

export const BUDGET_RANGES = [
  '₹6L - ₹10L (Essential)',
  '₹10L - ₹18L (Standard)',
  '₹18L - ₹30L (Premium)',
  '₹30L - ₹50L (Luxury)',
  '₹50L+ (Ultra Luxury / Villa)'
];

export const TIMELINES = [
  'Immediately (Within 1-2 weeks)',
  'Within 1 Month',
  '1 to 3 Months',
  '3+ Months (Planning stage)'
];
