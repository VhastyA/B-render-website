export type PageRoute = 'home' | 'work' | 'about' | 'services' | 'contact';

export type ProjectCategory =
  | 'All'
  | 'Exterior'
  | 'Interior'
  | 'Civic'
  | 'Hospitality';

export type ShowcaseAuthorGroup = 'All' | 'Student Capstone' | 'Faculty Work';

export type ServiceScopeId =
  | 'archviz-foundations'
  | 'photoreal-exteriors'
  | 'interior-materiality'
  | 'realtime-walkthroughs';

export interface RenderProject {
  id: string;
  title: string;
  location: string;
  artist: string;
  authorGroup: Exclude<ShowcaseAuthorGroup, 'All'>;
  cohortLabel: string;
  category: Exclude<ProjectCategory, 'All'>;
  programId: ServiceScopeId;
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

export interface SyllabusModule {
  week: string;
  topic: string;
  outcome: string;
}

export interface AcademyProgram {
  id: ServiceScopeId;
  index: string;
  title: string;
  duration: string;
  intakeDate: string;
  seatsRemaining: string;
  softwareStack: string;
  deliverables: string[];
  syllabus: SyllabusModule[];
}

export interface FacultyMentor {
  id: string;
  initials: string;
  name: string;
  role: string;
  experience: string;
  specialty: string;
  bio: string;
}

export interface CritiqueSession {
  id: string;
  date: string;
  time: string;
  title: string;
  mentor: string;
  format: string;
}

export interface StarterResource {
  id: string;
  code: string;
  title: string;
  category: string;
  summary: string;
  checklist: string[];
}

export const STUDIO_LOGO = '/assets/aistudio/b-render-logo_1d9d096d.png';

export const HERO_RENDER = {
  image: '/src/assets/images/hero_coastal_villa_render_1795377165592.jpg',
  alt: 'Aburi Horizon Villa Terrace architectural visualization study',
};

export const RENDER_PROJECTS: RenderProject[] = [
  {
    id: 'kofi-pavilion',
    title: 'Cantilevered Courtyard Pavilion',
    location: 'Cantonments, Accra',
    artist: 'Kwame Boateng',
    authorGroup: 'Student Capstone',
    cohortLabel: 'Photoreal Exteriors · Cohort 09',
    category: 'Exterior',
    programId: 'photoreal-exteriors',
    year: '2026',
    image: '/src/assets/images/gallery_courtyard_pavilion_1795377166139.jpg',
    specs: {
      engine: 'V-Ray 7',
      lens: '24mm Tilt-Shift',
      lighting: 'Late Afternoon HDRI',
      resolution: '8K',
    },
    breakdownNote:
      'Constructed from CAD floor plans with layered board-formed concrete maps, warm soffit bounce fill, and physical sky atmospheric haze.',
  },
  {
    id: 'cantonments-penthouse',
    title: 'Travertine & Smoked Oak Residence',
    location: 'Airport Residential, Accra',
    artist: 'Ama Mensah-Bonsu',
    authorGroup: 'Student Capstone',
    cohortLabel: 'Interior Materiality · Cohort 11',
    category: 'Interior',
    programId: 'interior-materiality',
    year: '2026',
    image: '/src/assets/images/gallery_penthouse_living_1795377166274.jpg',
    specs: {
      engine: 'Corona 12',
      lens: '35mm Prime',
      lighting: 'Diffused North Skylight',
      resolution: '8K',
    },
    breakdownNote:
      'Focused on physical roughness calibration across honed travertine, linen upholstery, and smoked oak millwork using LightMix layers.',
  },
  {
    id: 'accra-civic-atrium',
    title: 'Oculus Civic Art Atrium',
    location: 'Osu, Accra',
    artist: 'B-Render Faculty Studio',
    authorGroup: 'Faculty Work',
    cohortLabel: 'Faculty Demonstration Study',
    category: 'Civic',
    programId: 'realtime-walkthroughs',
    year: '2025',
    image: '/src/assets/images/gallery_cultural_museum_1795377165505.jpg',
    specs: {
      engine: 'Unreal 5 + Corona',
      lens: '21mm Architectural',
      lighting: 'Volumetric Oculus Sun',
      resolution: '8K',
    },
    breakdownNote:
      'Used in Week 07 live critique to teach volumetric god-rays, museum acoustic baffle modeling, and real-time Lumen bounce accuracy.',
  },
  {
    id: 'labadi-cliff-suites',
    title: 'Nocturne Limestone Plunge Suite',
    location: 'Takoradi Coastline',
    artist: 'Esi Yankey',
    authorGroup: 'Student Capstone',
    cohortLabel: 'ArchViz Foundations · Cohort 12',
    category: 'Hospitality',
    programId: 'archviz-foundations',
    year: '2026',
    image: '/src/assets/images/gallery_boutique_hotel_1795377166968.jpg',
    specs: {
      engine: 'Corona 12',
      lens: '28mm Wide',
      lighting: 'Blue-Hour Kelvin Balance',
      resolution: '8K',
    },
    breakdownNote:
      'Balances cool coastal twilight sky against 2700K architectural cove illumination and crisp pool water caustics.',
  },
];

export const ACADEMY_PROGRAMS: AcademyProgram[] = [
  {
    id: 'archviz-foundations',
    index: '01',
    title: 'ArchViz Foundations',
    duration: '6 Weeks · Live Cohort',
    intakeDate: 'Starts Jan 19, 2027',
    seatsRemaining: '6 / 14 Seats Open',
    softwareStack: 'SketchUp · V-Ray 7 · Photoshop',
    deliverables: [
      'Clean CAD-to-3D Scene Setup',
      'Two-Point Perspective Framing',
      '2 Portfolio Exterior & Interior Stills',
    ],
    syllabus: [
      { week: 'Weeks 1–2', topic: 'Architectural Modeling & Scale', outcome: 'Clean watertight shells from DWG plans' },
      { week: 'Weeks 3–4', topic: 'Camera Composition & Daylight', outcome: 'Balanced natural sun and sky studies' },
      { week: 'Weeks 5–6', topic: 'PBR Shaders & Post-Production', outcome: 'Final 4K/8K portfolio critique' },
    ],
  },
  {
    id: 'photoreal-exteriors',
    index: '02',
    title: 'Photoreal Exteriors & Lighting',
    duration: '8 Weeks · Intensive',
    intakeDate: 'Starts Feb 02, 2027',
    seatsRemaining: '4 / 12 Seats Open',
    softwareStack: '3ds Max · V-Ray 7 · Forest Pack',
    deliverables: [
      'HDRI & Golden-Hour Atmosphere',
      'Botanical Scattering & Context',
      'Dusk & Daylight Hero Series',
    ],
    syllabus: [
      { week: 'Weeks 1–2', topic: 'Site Context & Terrain Massing', outcome: 'Authentic coastal and urban surroundings' },
      { week: 'Weeks 3–5', topic: 'Lighting Storytelling & HDRI', outcome: 'Dawn, noon, and blue-hour passes' },
      { week: 'Weeks 6–8', topic: 'Vegetation & Crowd Integration', outcome: 'Competition-grade exterior presentation' },
    ],
  },
  {
    id: 'interior-materiality',
    index: '03',
    title: 'Interior Materiality & Corona',
    duration: '8 Weeks · Intensive',
    intakeDate: 'Starts Feb 16, 2027',
    seatsRemaining: '5 / 12 Seats Open',
    softwareStack: '3ds Max · Corona 12 · Marvelous',
    deliverables: [
      'Physical Roughness & Imperfections',
      'Soft Fabrics & Custom Millwork',
      'LightMix Color-Graded Suite',
    ],
    syllabus: [
      { week: 'Weeks 1–3', topic: 'Bespoke Furniture & Drapery', outcome: 'High-detail joinery and cloth folds' },
      { week: 'Weeks 4–6', topic: 'Natural Stone, Timber & Glass', outcome: 'Micro-roughness and anisotropic maps' },
      { week: 'Weeks 7–8', topic: 'Corona LightMix & Film Grading', outcome: 'Editorial interior vignette sequence' },
    ],
  },
  {
    id: 'realtime-walkthroughs',
    index: '04',
    title: 'Real-Time Walkthroughs & Film',
    duration: '10 Weeks · Studio Lab',
    intakeDate: 'Starts Mar 02, 2027',
    seatsRemaining: '3 / 10 Seats Open',
    softwareStack: 'Unreal Engine 5.5 · Lumen · Resolve',
    deliverables: [
      '60fps Interactive Lumen Walkthrough',
      'Cinema Sequencer Camera Rigs',
      '4K Sound-Scored Showreel Film',
    ],
    syllabus: [
      { week: 'Weeks 1–3', topic: 'Datasmith & Lumen GI Calibration', outcome: 'Real-time architectural lighting rig' },
      { week: 'Weeks 4–7', topic: 'Cine Camera & Motion Choreography', outcome: 'Smooth architectural dolly sequences' },
      { week: 'Weeks 8–10', topic: 'Movie Render Queue & Grading', outcome: 'Mastered 4K architectural film' },
    ],
  },
];

export const FACULTY_MENTORS: FacultyMentor[] = [
  {
    id: 'mentor-kofi',
    initials: 'KO',
    name: 'Kofi Okyere',
    role: 'Principal Visualization Director',
    experience: '11 Years Practice',
    specialty: 'Exterior Lighting & Competition Direction',
    bio: 'Leads studio commissions and oversees final portfolio critiques across civic, coastal residential, and competition tracks.',
  },
  {
    id: 'mentor-nadia',
    initials: 'NA',
    name: 'Nadia Appiah',
    role: 'Lead Interior & Shader Instructor',
    experience: '8 Years Practice',
    specialty: 'Corona Materiality & Editorial Framing',
    bio: 'Architectural interior specialist focused on physical stone, timber, and natural daylight calibration for hospitality studios.',
  },
  {
    id: 'mentor-daniel',
    initials: 'DT',
    name: 'Daniel Tetteh',
    role: 'Real-Time & Film Lead',
    experience: '9 Years Practice',
    specialty: 'Unreal Engine 5 & Camera Choreography',
    bio: 'Directs real-time interactive walkthroughs and architectural film sequencing for international property developments.',
  },
];

export const CRITIQUE_SESSIONS: CritiqueSession[] = [
  {
    id: 'critique-01',
    date: 'Thu, Dec 10',
    time: '18:00 GMT',
    title: 'Exterior Daylight: Fixing Flat Architectural Shadows',
    mentor: 'Kofi Okyere',
    format: 'Live Open Critique · 60 Min',
  },
  {
    id: 'critique-02',
    date: 'Tue, Dec 15',
    time: '18:00 GMT',
    title: 'Calibrating Travertine & Smoked Oak Roughness',
    mentor: 'Nadia Appiah',
    format: 'Material Lab Breakdown · 45 Min',
  },
  {
    id: 'critique-03',
    date: 'Thu, Dec 17',
    time: '18:00 GMT',
    title: 'Portfolio Review Prep for Hiring Studios',
    mentor: 'Daniel Tetteh',
    format: 'Admissions Q&A · 60 Min',
  },
];

export const STARTER_RESOURCES: StarterResource[] = [
  {
    id: 'res-lighting',
    code: 'GUIDE 01',
    title: 'Architectural Daylight & Blue-Hour Ratio Sheet',
    category: 'Lighting Fundamentals',
    summary:
      'Exact exposure, sun elevation, and 2700K interior fill ratios we teach during Week 2 exterior critiques.',
    checklist: [
      'Keep sun angle between 14° and 26° for long structural shadow relief.',
      'Set interior practical fill to 2700K–3000K against 6500K sky bounce.',
      'Always validate exposure and shadow contrast before adding dense foliage or props.',
    ],
  },
  {
    id: 'res-framing',
    code: 'GUIDE 02',
    title: '24mm–35mm Two-Point Architectural Camera Checklist',
    category: 'Composition',
    summary:
      'Repeatable camera placement checklist for eliminating vertical distortion and anchoring foreground depth.',
    checklist: [
      'Lock vertical tilt correction (shift) so structural columns stay plumb.',
      'Position horizon line at one-third height for grounded human-eye scale.',
      'Anchor one foreground tactile edge (step, parapet, or foliage shadow).',
    ],
  },
  {
    id: 'res-shaders',
    code: 'GUIDE 03',
    title: 'Physical Roughness Calibration for Stone & Timber',
    category: 'Materiality',
    summary:
      'Real-world glossiness and IOR starting values so architectural surfaces catch grazing highlights naturally.',
    checklist: [
      'Never leave roughness at a flat uniform number—layer subtle 0.08 variation.',
      'Keep honed travertine roughness in the 0.35–0.52 range with fine bump.',
      'Use architectural glass IOR 1.52 with subtle green edge absorption.',
    ],
  },
];

export const CLIENT_COLLABORATORS = [
  { name: 'Okyere & Partners', code: 'OP' },
  { name: 'Duffy Spatial Lab', code: 'DS' },
  { name: 'Mensah Atelier', code: 'MA' },
  { name: 'Studio Kweku', code: 'SK' },
  { name: 'Aburi Estates', code: 'AE' },
  { name: 'Cantonments Design', code: 'CD' },
  { name: 'Coastline Realty', code: 'CR' },
  { name: 'Northstone Group', code: 'NG' },
];
