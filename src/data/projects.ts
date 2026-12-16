export type PageRoute = 'home' | 'work' | 'about' | 'services' | 'contact' | 'admin';

export type ProjectCategory =
  | 'All'
  | 'Exterior'
  | 'Interior'
  | 'Civic'
  | 'Hospitality';

export type ShowcaseProjectType = 'All' | 'Commissioned' | 'Studio R&D';

export type ServiceScopeId =
  | 'exterior-stills'
  | 'interior-materiality'
  | 'masterplan-aerials'
  | 'realtime-walkthroughs';

export interface RenderProject {
  id: string;
  title: string;
  location: string;
  clientOrLead: string;
  projectType: Exclude<ShowcaseProjectType, 'All'>;
  scopeLabel: string;
  category: Exclude<ProjectCategory, 'All'>;
  serviceId: ServiceScopeId;
  year: string;
  image: string;
  specs: {
    engine: string;
    lens: string;
    lighting: string;
    resolution: string;
  };
  breakdownNote: string;
}

export interface PipelinePhase {
  phase: string;
  title: string;
  deliverable: string;
}

export interface StudioServicePackage {
  id: ServiceScopeId;
  index: string;
  title: string;
  turnaround: string;
  availability: string;
  outputFormat: string;
  softwareStack: string;
  deliverables: string[];
  workflowPhases: PipelinePhase[];
}

export interface StudioDirector {
  id: string;
  initials: string;
  name: string;
  role: string;
  experience: string;
  specialty: string;
  bio: string;
  imageUrl?: string;
}

export interface ProductionStep {
  id: string;
  step: string;
  title: string;
  summary: string;
  checklist: string[];
}

export type FAQCategory = 'All' | 'Project Timelines' | 'Licensing & Rights';

export interface FAQItem {
  id: string;
  category: Exclude<FAQCategory, 'All'>;
  question: string;
  answer: string;
  keyDetail: string;
}

export interface PartnerItem {
  id: string;
  name: string;
  sector: string;
  details: string;
  imageUrl: string;
  websiteUrl?: string;
  createdAt: string;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  clientName: string;
  clientRole?: string;
  projectTitle: string;
  createdAt: string;
}

export interface ProjectInquiryRecord {
  referenceId: string;
  inquiryType: string;
  fullName: string;
  email: string;
  firmName: string;
  serviceTitle: string;
  referenceUrl?: string;
  preferredDate: string;
  notes?: string;
  turnaroundEstimate: string;
  createdAt: string;
}

export interface SocialLinks {
  whatsapp?: string;
  instagram?: string;
  youtube?: string;
  tiktok?: string;
}

export const DEFAULT_SOCIAL_LINKS = {
  whatsapp: 'https://wa.me/233552638169',
  instagram: 'https://www.instagram.com/b_render1?utm_source=qr&cnvx=Nmk3MTczYzM1aXFi',
  youtube: '',
  tiktok: '',
  email: 'b.render343@gmail.com',
  phone: '0552638169',
  telHref: 'tel:+233552638169',
} as const;

export const STUDIO_LOGO = '/assets/aistudio/b-render-logo_1d9d096d.png';

export const HERO_RENDER = {
  image: '/src/assets/images/hero_coastal_villa_render_1795377165592.jpg',
  alt: 'Aburi Horizon Villa Terrace architectural visualization commission',
};

export const RENDER_PROJECTS: RenderProject[] = [
  {
    id: 'kofi-pavilion',
    title: 'Cantilevered Courtyard Pavilion',
    location: 'Cantonments, Accra',
    clientOrLead: 'Private Residential Commission',
    projectType: 'Commissioned',
    scopeLabel: 'Exterior Hero Series · 4 Views',
    category: 'Exterior',
    serviceId: 'exterior-stills',
    year: '2026',
    image: '/src/assets/images/gallery_courtyard_pavilion_1795377166139.jpg',
    specs: {
      engine: 'V-Ray 7',
      lens: '24mm Tilt-Shift',
      lighting: 'Late Afternoon HDRI',
      resolution: '8K',
    },
    breakdownNote:
      'Built directly from architectural CAD drawings with bespoke board-formed concrete shaders, warm soffit bounce fill, and physical sky atmospheric haze.',
  },
  {
    id: 'cantonments-penthouse',
    title: 'Travertine & Smoked Oak Residence',
    location: 'Airport Residential, Accra',
    clientOrLead: 'Boutique Interior Development',
    projectType: 'Commissioned',
    scopeLabel: 'Interior Materiality · 6 Views',
    category: 'Interior',
    serviceId: 'interior-materiality',
    year: '2026',
    image: '/src/assets/images/gallery_penthouse_living_1795377166274.jpg',
    specs: {
      engine: 'Corona 12',
      lens: '35mm Prime',
      lighting: 'Diffused North Skylight',
      resolution: '8K',
    },
    breakdownNote:
      'Calibrated physical roughness across honed travertine, linen upholstery, and smoked oak millwork with layered Corona LightMix mood passes.',
  },
  {
    id: 'accra-civic-atrium',
    title: 'Oculus Civic Art Atrium',
    location: 'Osu, Accra',
    clientOrLead: 'B-Render Studio R&D',
    projectType: 'Studio R&D',
    scopeLabel: 'Real-Time Film & Atrium Stills',
    category: 'Civic',
    serviceId: 'realtime-walkthroughs',
    year: '2025',
    image: '/src/assets/images/gallery_cultural_museum_1795377165505.jpg',
    specs: {
      engine: 'Unreal 5 + Corona',
      lens: '21mm Architectural',
      lighting: 'Volumetric Oculus Sun',
      resolution: '8K',
    },
    breakdownNote:
      'Internal studio spatial study exploring volumetric oculus daylighting, acoustic timber baffle geometry, and real-time Lumen bounce fidelity.',
  },
  {
    id: 'labadi-cliff-suites',
    title: 'Nocturne Limestone Plunge Suite',
    location: 'Takoradi Coastline',
    clientOrLead: 'Coastal Hospitality Commission',
    projectType: 'Commissioned',
    scopeLabel: 'Twilight Hospitality · 3 Views',
    category: 'Hospitality',
    serviceId: 'exterior-stills',
    year: '2026',
    image: '/src/assets/images/gallery_boutique_hotel_1795377166968.jpg',
    specs: {
      engine: 'Corona 12',
      lens: '28mm Wide',
      lighting: 'Blue-Hour Kelvin Balance',
      resolution: '8K',
    },
    breakdownNote:
      'Balances cool coastal twilight sky against 2700K architectural cove illumination and crisp pool water caustics for pre-sales launch collateral.',
  },
];

export const STUDIO_SERVICES: StudioServicePackage[] = [
  {
    id: 'exterior-stills',
    index: '01',
    title: 'Exterior Architectural Stills',
    turnaround: '5–8 Business Days',
    availability: 'Open for Commissions',
    outputFormat: '8K TIFF & Layered EXR',
    softwareStack: '3ds Max · V-Ray 7 · Forest Pack',
    deliverables: [
      'Clean CAD / BIM Geometry Integration',
      'Daylight, Golden-Hour & Twilight Views',
      '2 Consolidated Client Revision Rounds',
    ],
    workflowPhases: [
      {
        phase: 'Days 1–2',
        title: 'CAD Audit & Camera Lock',
        deliverable: 'Clay perspective previews for angle approval',
      },
      {
        phase: 'Days 3–5',
        title: 'Lighting, Foliage & Shaders',
        deliverable: 'Full-color draft renders with site context',
      },
      {
        phase: 'Days 6–8',
        title: 'Revisions & 8K Mastering',
        deliverable: 'Final color-graded 8K stills & print masters',
      },
    ],
  },
  {
    id: 'interior-materiality',
    index: '02',
    title: 'Interior & Materiality Stills',
    turnaround: '5–10 Business Days',
    availability: 'Open for Commissions',
    outputFormat: '8K TIFF & Color Passes',
    softwareStack: '3ds Max · Corona 12 · Marvelous',
    deliverables: [
      'Bespoke Millwork, Stone & Soft Fabrics',
      'Physical Daylight & 2700K Practical Balance',
      'LightMix Day-to-Evening Variants',
    ],
    workflowPhases: [
      {
        phase: 'Days 1–3',
        title: 'Interior Modeling & FF&E Placement',
        deliverable: 'Signed-off furniture & camera composition',
      },
      {
        phase: 'Days 4–6',
        title: 'Shader Calibration & Lighting',
        deliverable: 'Material-accurate lighting drafts',
      },
      {
        phase: 'Days 7–10',
        title: 'Fine Styling & 8K Delivery',
        deliverable: 'Final editorial interior image suite',
      },
    ],
  },
  {
    id: 'masterplan-aerials',
    index: '03',
    title: 'Masterplan & Aerial Visualization',
    turnaround: '7–12 Business Days',
    availability: 'Booking Next Slot',
    outputFormat: '8K–12K Print & Billboards',
    softwareStack: '3ds Max · V-Ray 7 · GIS Terrain',
    deliverables: [
      'Contextual Urban & Topographic Massing',
      'Elevated Drone & Bird’s-Eye Perspectives',
      'Investor Deck & Planning Submission Masters',
    ],
    workflowPhases: [
      {
        phase: 'Days 1–4',
        title: 'Terrain, Roads & Context Massing',
        deliverable: 'Verified site footprint & aerial camera angles',
      },
      {
        phase: 'Days 5–8',
        title: 'Atmospheric Haze & Landscape Scatter',
        deliverable: 'Detailed environmental draft plates',
      },
      {
        phase: 'Days 9–12',
        title: 'High-Res Rendering & Retouching',
        deliverable: 'Large-format 12K billboard-ready files',
      },
    ],
  },
  {
    id: 'realtime-walkthroughs',
    index: '04',
    title: 'Real-Time Walkthroughs & Film',
    turnaround: '3–5 Weeks',
    availability: 'Limited Monthly Slots',
    outputFormat: '4K ProRes & MP4 Film',
    softwareStack: 'Unreal Engine 5.5 · Lumen · Resolve',
    deliverables: [
      '60fps Interactive Lumen Walkthrough',
      'Architectural Cinema Camera Choreography',
      'Color-Graded & Sound-Scored 4K Film',
    ],
    workflowPhases: [
      {
        phase: 'Weeks 1–2',
        title: 'Scene Optimization & Storyboard',
        deliverable: 'Animatic camera path & Lumen lighting lock',
      },
      {
        phase: 'Weeks 3–4',
        title: 'Shader Polish & Foliage Motion',
        deliverable: 'Full-sequence 1080p review cut',
      },
      {
        phase: 'Week 5',
        title: 'Movie Render Queue & Grading',
        deliverable: 'Mastered 4K ProRes/MP4 architectural film',
      },
    ],
  },
];

export const STUDIO_DIRECTORS: StudioDirector[] = [
  {
    id: 'director-kofi',
    initials: 'KO',
    name: 'Kofi Okyere',
    role: 'Principal Visualization Director',
    experience: '11 Years Practice',
    specialty: 'Exterior Lighting & Competition Direction',
    bio: 'Directs flagship residential, civic, and international competition commissions from initial spatial framing to final 8K print mastering.',
  },
  {
    id: 'director-nadia',
    initials: 'NA',
    name: 'Nadia Appiah',
    role: 'Lead Interior & Materiality Artist',
    experience: '8 Years Practice',
    specialty: 'Corona Materiality & Editorial Framing',
    bio: 'Specializes in tactile stone, bespoke timber joinery, and natural daylight calibration for boutique hospitality and private residences.',
  },
  {
    id: 'director-daniel',
    initials: 'DT',
    name: 'Daniel Tetteh',
    role: 'Real-Time & Architectural Film Lead',
    experience: '9 Years Practice',
    specialty: 'Unreal Engine 5 & Camera Choreography',
    bio: 'Leads interactive Unreal Engine 5 environments and scored architectural launch films for property developers and urban masterplans.',
  },
];

export const PRODUCTION_PIPELINE: ProductionStep[] = [
  {
    id: 'step-brief',
    step: 'STAGE 01',
    title: 'Brief, CAD Audit & Angle Lock',
    summary:
      'We inspect your Revit, Rhino, SketchUp, or DWG drawings and return clean perspective previews for composition sign-off.',
    checklist: [
      'Model geometry cleanup and real-world scale verification',
      '2–3 camera framing options per view with focal length specs',
      'Early structural sign-off before high-res shader passes begin',
    ],
  },
  {
    id: 'step-lookdev',
    step: 'STAGE 02',
    title: 'Daylight, Atmosphere & Materiality',
    summary:
      'Custom PBR textures, regional vegetation, and physically accurate daylight or blue-hour balance aligned to your material schedule.',
    checklist: [
      'Matched to architectural material boards and finish specs',
      'Two consolidated revision milestones for lighting and styling',
      'Corona LightMix / EXR pass separation for clean control',
    ],
  },
  {
    id: 'step-delivery',
    step: 'STAGE 03',
    title: '8K Mastering & Commercial Licensing',
    summary:
      'Final uncompressed stills and graded 4K films delivered ready for investor decks, planning boards, web, and large-format print.',
    checklist: [
      '8K PNG/TIFF stills plus 16-bit layered post-production masters',
      'Perpetual worldwide project marketing license included',
      'Optional native scene archive buyout or multi-party extensions',
    ],
  },
];

export const FAQ_ITEMS: FAQItem[] = [
  {
    id: 'faq-still-timeline',
    category: 'Project Timelines',
    question: 'How long does an architectural still visualization package take?',
    answer:
      'Standard exterior or interior packages (2 to 4 Hero Views) take 5 to 10 business days from receipt of final CAD/BIM drawings. Days 1–3 cover geometry cleanup and camera angle lock, Days 4–6 establish lighting and shaders, and Days 7–10 complete two consolidated revision rounds plus final 8K rendering.',
    keyDetail: '5–10 Business Days · 2–4 Views',
  },
  {
    id: 'faq-film-timeline',
    category: 'Project Timelines',
    question: 'What is the production schedule for an Unreal Engine 5 walkthrough or film?',
    answer:
      'Interactive Unreal Engine 5.5 walkthroughs and 4K scored architectural films require 3 to 5 weeks depending on site scale and interior joinery complexity. Weekly sign-offs occur at camera choreography, real-time Lumen lighting calibration, and Movie Render Queue mastering.',
    keyDetail: '3–5 Weeks · Weekly Milestones',
  },
  {
    id: 'faq-revisions',
    category: 'Project Timelines',
    question: 'How do revision rounds work without delaying launch deadlines?',
    answer:
      'Two structured revision rounds are built into every studio timeline. Camera angles and massing are signed off before high-resolution lighting passes begin, keeping later feedback focused cleanly on material warmth, planting density, and atmospheric color grading.',
    keyDetail: '2 Consolidated Revision Rounds',
  },
  {
    id: 'faq-rush-timeline',
    category: 'Project Timelines',
    question: 'Can B-Render accommodate urgent competition or planning deadlines?',
    answer:
      'Yes. For architectural competitions and tight investor presentations, we offer dedicated 72-hour express sprints with prioritized render-farm allocation once base CAD/3D geometry and material references are received.',
    keyDetail: '72-Hr Competition Sprint',
  },
  {
    id: 'faq-commercial-license',
    category: 'Licensing & Rights',
    question: 'What commercial usage rights come with commissioned studio renders?',
    answer:
      'Every completed studio commission includes a perpetual, worldwide Commercial Marketing License for the commissioning architecture firm or developer—covering web, pitch decks, planning submissions, print brochures, and social channels for that specific development.',
    keyDetail: 'Perpetual Worldwide Project License',
  },
  {
    id: 'faq-source-files',
    category: 'Licensing & Rights',
    question: 'Are native 3ds Max, Corona, V-Ray, or Unreal scene files included?',
    answer:
      'Standard delivery provides final 8K PNG/TIFF stills, 16-bit layered EXR/PSD post passes, and 4K ProRes/MP4 films. Native project scene archives and third-party asset transfer licenses remain proprietary by default, or can be added through a dedicated Source File Buyout.',
    keyDetail: 'Final 8K / 4K Masters · Optional Buyout',
  },
  {
    id: 'faq-cad-inputs',
    category: 'Project Timelines',
    question: 'What architectural files do we need to send before production begins?',
    answer:
      'We accept Revit (.rvt), Rhino (.3dm), SketchUp (.skp), Archicad, FBX, or 2D DWG floor plans and elevations alongside PDF finish schedules or mood references. If only 2D CAD drawings exist, our modeling team builds the 3D shell during Stage 01.',
    keyDetail: 'Revit · Rhino · SketchUp · DWG',
  },
  {
    id: 'faq-multiparty-license',
    category: 'Licensing & Rights',
    question: 'Can third-party brokers or joint-venture partners reuse the renders?',
    answer:
      'A standard license covers the primary commissioning studio or property developer. If external real estate brokerages, billboard campaigns, or joint-venture investors need independent reproduction rights, a Multi-Party Distribution Extension can be added prior to final delivery.',
    keyDetail: 'Multi-Party Extension Available',
  },
];
