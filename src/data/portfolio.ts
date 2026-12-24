export interface NavLinkItem {
  id: string;
  label: string;
}

export interface SocialLink {
  id: 'github' | 'linkedin' | 'facebook' | 'instagram' | 'email';
  label: string;
  displayValue: string;
  href: string | null; // null when placeholder is not yet replaced by user's real URL
  isPlaceholder: boolean;
}

export interface ProjectFeature {
  title: string;
  iconKey: string;
}

export interface ProjectItem {
  id: string;
  number: string;
  shortTitle: string;
  title: string;
  category: 'Full-Stack' | 'Luxury Web' | 'Mobile';
  theme: 'emerald' | 'gold' | 'violet';
  previewType: 'real-screenshot' | 'illustrative-mockup';
  previewLabel: string;
  description: string;
  highlights: string[];
  features?: ProjectFeature[];
  technologies: string[];
  thumbnailKey: 'rentlanka' | 'aurum' | 'rasadeal';
  liveUrl: string | null;
  githubUrl: string | null;
  accentGradient: string;
}

export interface EducationItem {
  id: string;
  degree: string;
  institution?: string;
  detail?: string;
  status?: string;
  isCurrent?: boolean;
}

export const PROFILE = {
  brandName: 'HimaKash',
  fullName: 'Himasha Kashmira',
  greeting: "HELLO, I'M HIMASHA KASHMIRA",
  primaryRole: 'Software Engineer',
  title: 'Full-Stack Developer & UI/UX Designer',
  fullTitle: 'Software Engineer | Full-Stack Developer & UI/UX Designer',
  institute: 'Institute of Software Engineering (IJSE)',
  email: 'himashakashmira7@gmail.com',
  tagline: 'Creating Digital Experiences That Matter.',
  heroDescription:
    'I transform ideas into modern digital solutions through software engineering, innovative technology, and creative design.',
  footerTagline: 'Design. Develop. Innovate.',
  specializations: [
    'Full-Stack Development',
    'UI/UX Design',
    'Creative Problem Solving',
  ],
  typingRoles: [
    'Full-Stack Development',
    'UI/UX Design',
    'Creative Problem Solving',
  ],
  cv: {
    // Replace with '/cv/Himasha-Kashmira-CV.pdf' once you place your CV PDF in public/cv/
    fileUrl: null as string | null,
    fileName: 'Himasha-Kashmira-CV.pdf',
  },
};

export const NAV_LINKS: NavLinkItem[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'education', label: 'Education' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
];

export const SOCIAL_LINKS: SocialLink[] = [
  {
    id: 'github',
    label: 'GitHub',
    displayValue: 'github.com/himashakashmira',
    href: 'https://github.com/himashakashmira',
    isPlaceholder: false,
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    displayValue: 'linkedin.com/in/himasha-kashmira-201a64385',
    href: 'https://www.linkedin.com/in/himasha-kashmira-201a64385',
    isPlaceholder: false,
  },
  {
    id: 'facebook',
    label: 'Facebook',
    displayValue: 'facebook.com/share/1CxFE4X3AT',
    href: 'https://www.facebook.com/share/1CxFE4X3AT/',
    isPlaceholder: false,
  },
  {
    id: 'instagram',
    label: 'Instagram',
    displayValue: 'instagram.com/himasha_kw',
    href: 'https://www.instagram.com/himasha_kw/',
    isPlaceholder: false,
  },
  {
    id: 'email',
    label: 'Email',
    displayValue: 'himashakashmira7@gmail.com',
    href: 'mailto:himashakashmira7@gmail.com',
    isPlaceholder: false,
  },
];

export const ABOUT_CONTENT = {
  heading: 'About Me',
  paragraphs: [
    "I'm Himasha Kashmira, a passionate software developer focused on building modern digital experiences.",
    'I enjoy developing web and mobile applications, designing intuitive user interfaces, solving real-world problems, and exploring innovative technologies.',
    'My interests include full-stack development, database design, software architecture, and UI/UX design.',
    'I believe great software combines clean engineering, thoughtful design, and meaningful user experiences.',
    "I'm continuously learning, building projects, and improving my ability to transform ideas into practical digital solutions.",
  ],
  highlights: [
    {
      id: 'development',
      number: '01',
      title: 'Software Development',
      subtitle: 'Engineering reliable web & mobile applications end to end',
    },
    {
      id: 'uiux',
      number: '02',
      title: 'Creative UI/UX Design',
      subtitle: 'Crafting intuitive interfaces with clean visual hierarchy',
    },
    {
      id: 'learning',
      number: '03',
      title: 'Continuous Learning',
      subtitle: 'Exploring modern architecture, tools, and engineering craft',
    },
  ],
};

export const EDUCATION_TIMELINE: EducationItem[] = [
  {
    id: 'ijse-hdse',
    degree: 'Higher Diploma in Software Engineering',
    institution: 'Institute of Software Engineering (IJSE)',
    status: 'Present',
    isCurrent: true,
  },
  {
    id: 'gce-al',
    degree: 'G.C.E. Advanced Level',
    detail: 'Maths Stream',
  },
  {
    id: 'gce-ol',
    degree: 'G.C.E. Ordinary Level',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'rentlanka',
    number: '01',
    shortTitle: 'RentLanka',
    title: 'RentLanka – Equipment & Vehicle Rental Management Platform',
    category: 'Full-Stack',
    theme: 'emerald',
    previewType: 'real-screenshot',
    previewLabel: 'Real App Screenshot',
    description:
      'A modern rental management platform designed to manage equipment and vehicle rental services across Sri Lanka.',
    highlights: [
      'Centralized inventory management for equipment and vehicle fleets across Sri Lanka',
      'Streamlined booking workflows, verified host guarantees, and escrow-backed rentals',
      'Full-stack architecture powered by React, Node.js, MongoDB, and Supabase',
    ],
    technologies: ['React', 'MongoDB', 'Supabase', 'Node.js'],
    thumbnailKey: 'rentlanka',
    liveUrl: 'https://rentlanka-fe.vercel.app',
    githubUrl: null,
    accentGradient: 'from-emerald-500/25 via-violet-500/20 to-teal-500/15',
  },
  {
    id: 'aurum-jewels',
    number: '02',
    shortTitle: 'AURUM JEWELS',
    title: 'AURUM JEWELS – Smart Jewellery Design & Management Platform',
    category: 'Luxury Web',
    theme: 'gold',
    previewType: 'real-screenshot',
    previewLabel: 'Real App Screenshot',
    description:
      'A luxury jewellery web platform designed to combine traditional craftsmanship with modern digital experiences. Customers can explore jewellery collections, view daily gold rates, calculate jewellery prices, place gold-plated imitation jewellery orders, and track jewellery orders and repair requests through personalized accounts.',
    highlights: [
      'Explore Heritage Gold & 18K PVD Lifestyle Imitation collections with live bullion rates',
      'Interactive jewellery price calculator paired with direct gold-plated ordering',
      'Personalized member accounts for order status tracking and repair management',
    ],
    features: [
      { title: 'Daily Gold Rate Display', iconKey: 'goldrate' },
      { title: 'Heritage Gold Collection', iconKey: 'heritage' },
      { title: 'Lifestyle Imitation Jewellery', iconKey: 'imitation' },
      { title: 'Interactive Jewellery Price Calculator', iconKey: 'calculator' },
      { title: 'Gold-Plated Jewellery Ordering', iconKey: 'ordering' },
      { title: 'Customer Authentication', iconKey: 'auth' },
      { title: 'Order Status Tracking', iconKey: 'tracking' },
      { title: 'Jewellery Repair Management', iconKey: 'repairs' },
    ],
    technologies: [],
    thumbnailKey: 'aurum',
    liveUrl: null,
    githubUrl: null,
    accentGradient: 'from-[#E5C16C]/25 via-[#B88B32]/15 to-[#F6E9CE]/20',
  },
  {
    id: 'rasadeal',
    number: '03',
    shortTitle: 'Rasa Deal',
    title: 'Rasa Deal – Smart Discount Discovery Platform',
    category: 'Mobile',
    theme: 'violet',
    previewType: 'real-screenshot',
    previewLabel: 'Real App Screens',
    description:
      'A mobile application concept designed to help users discover discounted food deals and special offers from food businesses.',
    highlights: [
      'Mobile-first deal discovery experience built for food businesses and customers',
      'Real-time deal updates and offer listings backed by Firebase',
      'Cross-platform React Native application architecture',
    ],
    technologies: ['React Native', 'Firebase'],
    thumbnailKey: 'rasadeal',
    liveUrl: null,
    githubUrl: null,
    accentGradient: 'from-purple-500/25 via-pink-500/20 to-amber-500/15',
  },
];
