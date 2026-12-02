/**
 * Central portfolio content configuration for Kothakota Siva Priya.
 * Update entries below to add projects, certifications, or link a hosted resume PDF.
 */

export interface EducationItem {
  id: string;
  index: string;
  degree: string;
  institution: string;
  location: string;
  level: string;
}

export interface SkillItem {
  name: string;
  category: 'Languages' | 'Web' | 'Databases & Tools';
  summary: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  category: 'AI & Systems' | 'Web Applications';
  shortDescription: string;
  detailedOverview: string;
  highlights: string[];
  technologies: string[];
  imageUrl: string;
  imageAlt: string;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  context: string;
  isPlaceholder?: boolean;
}

export const PROFILE = {
  name: 'Kothakota Siva Priya',
  shortName: 'Siva Priya',
  title: 'Computer Science Engineering Student | AI & ML Enthusiast',
  kicker: 'B.Tech CSE (AI & ML) · REVA University, Bangalore',
  introduction:
    'Passionate about technology, programming and building innovative solutions. Interested in Artificial Intelligence, Machine Learning and Web Development.',
  about:
    'I am a Computer Science and Engineering student specializing in Artificial Intelligence and Machine Learning at REVA University. I enjoy learning new technologies, solving problems and developing practical projects.',
  heroImage: '/src/assets/images/hero_ai_architecture_1796217843488.jpg',
  heroImageAlt: 'Abstract 3D geometric neural architecture sculpture in deep navy and violet lighting',
  contact: {
    email: 'kothakota.sivapriya920@gmail.com',
    linkedin: 'https://www.linkedin.com/in/kothakota-siva-priya-726299397/',
    github: 'https://github.com/kothakotasivapriya2008',
    location: 'Bangalore, India',
  },
  resume: {
    isPlaceholder: true,
    fileName: 'Kothakota_Siva_Priya_Resume_Placeholder.pdf',
    statusNote:
      'Interactive placeholder resume preview. Replace with your final PDF file when ready for deployment.',
  },
} as const;

export const FOCUS_PILLARS = [
  {
    label: 'Specialization',
    value: 'AI & Machine Learning',
  },
  {
    label: 'Engineering Focus',
    value: 'Web Development',
  },
  {
    label: 'University',
    value: 'REVA University',
  },
  {
    label: 'Featured Work',
    value: '4 Core Projects',
  },
] as const;

export const EDUCATION: EducationItem[] = [
  {
    id: 'btech',
    index: '01',
    degree: 'B.Tech – Computer Science and Engineering (Artificial Intelligence and Machine Learning)',
    institution: 'REVA University',
    location: 'Bangalore',
    level: 'Undergraduate Degree',
  },
  {
    id: 'intermediate',
    index: '02',
    degree: 'Intermediate',
    institution: 'Narayana College',
    location: 'Tirupati',
    level: 'Higher Secondary Education',
  },
  {
    id: 'schooling',
    index: '03',
    degree: 'Schooling',
    institution: 'Vikas Public English Medium School',
    location: 'Punganur',
    level: 'Secondary Education',
  },
];

export const SKILLS: SkillItem[] = [
  {
    name: 'C',
    category: 'Languages',
    summary: 'Structured programming fundamentals, memory concepts, and algorithmic problem solving.',
  },
  {
    name: 'Python',
    category: 'Languages',
    summary: 'Core language for AI & ML exploration, scripting, and problem solving.',
  },
  {
    name: 'HTML',
    category: 'Web',
    summary: 'Semantic markup and accessible document structure for modern web pages.',
  },
  {
    name: 'CSS',
    category: 'Web',
    summary: 'Responsive layouts, typography, and visual styling across viewports.',
  },
  {
    name: 'JavaScript',
    category: 'Web',
    summary: 'Interactive client-side logic, DOM workflows, and dynamic web applications.',
  },
  {
    name: 'Web Development',
    category: 'Web',
    summary: 'Designing and building responsive, user-focused full-stack web interfaces.',
  },
  {
    name: 'SQL',
    category: 'Databases & Tools',
    summary: 'Relational querying, schema design, and structured data retrieval.',
  },
  {
    name: 'MySQL',
    category: 'Databases & Tools',
    summary: 'Relational database management and persistent application data storage.',
  },
  {
    name: 'Git',
    category: 'Databases & Tools',
    summary: 'Distributed version control for tracking changes and branching workflows.',
  },
  {
    name: 'GitHub',
    category: 'Databases & Tools',
    summary: 'Code hosting, repository collaboration, and project portfolio management.',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'neural-city',
    title: 'Neural City',
    category: 'AI & Systems',
    shortDescription: 'AI-powered urban infrastructure digital twin.',
    detailedOverview:
      'Neural City is an AI-powered urban infrastructure digital twin project built to model, visualize, and evaluate connected city infrastructure systems. Developed and presented for the Arambh Hackathon.',
    highlights: [
      'Models urban infrastructure layers in a unified digital twin view.',
      'Applies AI-driven concepts to support smarter urban planning and monitoring.',
      'Showcased at the Arambh Hackathon with official participation recognition.',
    ],
    technologies: ['Artificial Intelligence', 'Machine Learning', 'Digital Twin', 'Python'],
    imageUrl: '/src/assets/images/project_neural_city_1796217843607.jpg',
    imageAlt: 'Isometric 3D visualization of Neural City smart urban infrastructure digital twin',
  },
  {
    id: 'vehicle-rental-system',
    title: 'Vehicle Rental System',
    category: 'Web Applications',
    shortDescription: 'A web application developed using HTML, CSS and Java.',
    detailedOverview:
      'A practical web application designed to streamline vehicle browsing, booking workflows, and rental management using clean HTML and CSS interfaces backed by Java application logic.',
    highlights: [
      'Structured front-end interface built with HTML and CSS.',
      'Backend rental workflow and business logic implemented in Java.',
      'Supports organized vehicle availability and reservation handling.',
    ],
    technologies: ['HTML', 'CSS', 'Java', 'Web Development'],
    imageUrl: '/src/assets/images/project_vehicle_rental_1796217844449.jpg',
    imageAlt: 'Overhead studio angle of a modern vehicle inside a geometric rental grid',
  },
  {
    id: 'ipl-ticket-booking',
    title: 'IPL Ticket Booking System',
    category: 'Web Applications',
    shortDescription: 'A React and Supabase-based ticket booking application.',
    detailedOverview:
      'An interactive match ticket reservation web application built with React for a responsive user interface and Supabase for real-time backend data management and booking persistence.',
    highlights: [
      'Component-driven React UI for match browsing and seat selection.',
      'Supabase integration for storing match schedules and ticket bookings.',
      'Clean, responsive booking flow across desktop and mobile devices.',
    ],
    technologies: ['React', 'Supabase', 'JavaScript', 'Web Development'],
    imageUrl: '/src/assets/images/project_ipl_booking_1796217845404.jpg',
    imageAlt: 'Twilight architectural view of a cricket stadium bowl under floodlights',
  },
  {
    id: 'carepulse',
    title: 'CarePulse',
    category: 'AI & Systems',
    shortDescription: 'Intelligent Hospital Appointment and Patient Flow Management System.',
    detailedOverview:
      'CarePulse is an intelligent hospital appointment and patient flow management system built to reduce scheduling friction, coordinate clinical queues, and improve patient intake visibility.',
    highlights: [
      'Streamlines patient appointment scheduling and clinic queue coordination.',
      'Focuses on intelligent patient flow visibility across hospital departments.',
      'Designed with reliability and clear information hierarchy for healthcare workflows.',
    ],
    technologies: ['Artificial Intelligence', 'Web Development', 'SQL', 'Patient Flow'],
    imageUrl: '/src/assets/images/project_carepulse_1796217845736.jpg',
    imageAlt: 'Minimalist architectural medical center visualization with flowing telemetry curves',
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'arambh-hackathon',
    title: 'Neural City — Arambh Hackathon Participation Certificate',
    issuer: 'Arambh Hackathon',
    context: 'Awarded for participating and presenting the Neural City AI-powered urban infrastructure digital twin project.',
    isPlaceholder: false,
  },
  {
    id: 'additional-cert-1',
    title: 'Additional Certification Slot 01',
    issuer: 'Space reserved for upcoming AI & ML or technical certification',
    context: 'Add verified certificate title, issuing organization, and completion details in src/data/portfolioData.ts.',
    isPlaceholder: true,
  },
  {
    id: 'additional-cert-2',
    title: 'Additional Certification Slot 02',
    issuer: 'Space reserved for upcoming Web Development or SQL certification',
    context: 'Add verified certificate title, issuing organization, and completion details in src/data/portfolioData.ts.',
    isPlaceholder: true,
  },
];
