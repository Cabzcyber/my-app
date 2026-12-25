export type NavSection = 'work' | 'experience' | 'about';

export type ProjectCategory = 'All' | 'Web App' | 'Mobile' | 'IoT & Hardware';

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  category: Exclude<ProjectCategory, 'All'>;
  primaryTag: string;
  tags: string[];
  repoUrl: string;
  liveUrl?: string;
  year: string;
  highlights: string[];
}

export interface ExperienceItem {
  id: string;
  title: string;
  company: string;
  date: string;
  location?: string;
  description: string;
  skills: string[];
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  image: string;
  caption: string;
}

export interface SkillGroup {
  category: string;
  skills: string[];
}

export interface EducationItem {
  level: string;
  institution: string;
}

export interface LanguageItem {
  name: string;
  proficiency: string;
}

export const PROFILE = {
  firstName: 'Luke Zichri',
  lastName: 'Cabatingan.',
  nickname: 'Cabz',
  githubUsername: 'Cabzcyber',
  role: 'Full Stack Developer',
  email: 'cabatinganlukezichri@gmail.com',
  avatar: '/LUKE.JPG',
  resumeUrl:
    'https://docs.google.com/document/d/1BHfcUoXl0JOaMTo4t3-JAPGgQ-0_4y65/edit?usp=sharing&ouid=112279365959930718905&rtpof=true&sd=true',
  shortBio:
    'A Full Stack Developer who designs and develops innovative and useful software apps, contributing to businesses and agencies to increase profits through my developed software products and websites.',
  fullBio:
    'I am a 4th year IT student (Top Performing student) and Full Stack Developer specializing in custom websites, software products, and Shopify storefronts. I help businesses and agencies increase marketing impact, sales, and profits through thoughtfully designed and engineered digital solutions—backed by hands-on certifications and real-world software, cybersecurity, and IoT builds.',
  socials: {
    github: 'https://github.com/Cabzcyber',
    linkedin: 'https://www.linkedin.com/in/luke-cabatingan-99076b285',
    facebook: 'https://www.facebook.com/zicri.mendoza.1',
    email: 'mailto:cabatinganlukezichri@gmail.com',
  },
} as const;

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  'All',
  'Web App',
  'Mobile',
  'IoT & Hardware',
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'happy-family',
    title: 'Happy Family Maternal System',
    subtitle: 'Capstone Research & Clinic Platform',
    description:
      'Our CAPSTONE Research Study and Software Product — a scalable medical clinic management system built for birthing homes, midwives, and maternal patient care.',
    image: '/HappyFamily_Clinic_Project.png',
    category: 'Web App',
    primaryTag: 'Healthcare',
    tags: ['Next.js', 'Prisma', 'PostgreSQL', 'Capstone'],
    repoUrl: 'https://github.com/Cabzcyber/happyfamilyclinic.git',
    year: '2026',
    highlights: [
      'Structured patient records, prenatal tracking, and EDD workflows tailored for midwives.',
      'Built with strict TypeScript, Zod validation, and containerized PostgreSQL architecture.',
    ],
  },
  {
    id: 'pickaree',
    title: 'Pickaree Pasundo & Pasugo App',
    subtitle: 'USTP Systemwide Pitching Qualifier',
    description:
      'The Qualified Innovations In USTP Pitching Competition — a mobile errand, delivery, and ride-assistance platform designed for local campus and city commuters.',
    image: '/pickarresubg.png',
    category: 'Mobile',
    primaryTag: 'Startup',
    tags: ['React Native', 'Expo', 'Mobile App', 'Pitch'],
    repoUrl: 'https://github.com/Cabzcyber/pickarryrespo.git',
    year: '2026',
    highlights: [
      'Represented PickaRee at the CET Demo Day Systemwide Pitching Competition at USTP-CDO.',
      'Focused on accessible mobile booking flows for campus and community logistics.',
    ],
  },
  {
    id: 'angel-portal',
    title: 'Mobile One Link Order Portal',
    subtitle: 'Family Pastries Online Ordering',
    description:
      'My Family Pastries Business turn Order process Online — streamlining mobile-first ordering through a fast single-link storefront.',
    image: '/angelProject.png',
    category: 'Web App',
    primaryTag: 'E-Commerce',
    tags: ['Web App', 'Order Portal', 'Mobile-First'],
    repoUrl: 'https://github.com/Cabzcyber/angelscross.git',
    year: '2025',
    highlights: [
      'Digitized manual pastry order intake into an intuitive one-link customer portal.',
      'Designed specifically for quick mobile browsing and friction-free order confirmation.',
    ],
  },
  {
    id: 'blynk-pet-feeder',
    title: 'BLYNK IoT Pet Feeder',
    subtitle: 'Smart App-Controlled Hardware',
    description:
      'BLYNK Smart App Control Pet Feeder — an Arduino-powered automated pet feeding device controllable remotely over Wi-Fi via mobile app.',
    image: '/BLYNKProjects.jpg',
    category: 'IoT & Hardware',
    primaryTag: 'IoT',
    tags: ['Arduino', 'BLYNK', 'Embedded', 'Hardware'],
    repoUrl: 'https://github.com/Cabzcyber/petfeerder-IOT-BLYNK.git',
    year: '2025',
    highlights: [
      'Remote dispensing triggers and scheduled feeding controls through the BLYNK IoT cloud.',
      'Integrated microcontroller hardware assembly with real-time mobile status feedback.',
    ],
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'pickarre',
    title: 'Founder & Pitcher of Pickarre',
    company: 'Entrepreneurship & Technology (CET), USTP · Self-employed',
    date: 'Mar 2026 – Present (3 mos)',
    location: 'Cagayan de Oro, Philippines · On-site',
    description:
      'Represented the PickaRee platform at the CET Demo Day Systemwide Pitching Competition at USTP-CDO.',
    skills: ['Leadership', 'Problem Solving', 'Communication', 'Information Technology'],
  },
  {
    id: 'gdg-ustp',
    title: 'IT Ambassador',
    company: 'Google Developer Groups on Campus USTP · Full-time',
    date: 'Aug 2025 – Mar 2026 (8 mos)',
    location: 'Hybrid',
    description:
      'Supported campus developer community initiatives, technical events, and peer coordination across USTP.',
    skills: ['Communication', 'Project Management', 'Teamwork', 'Leadership'],
  },
  {
    id: 'tesda-ncii',
    title: 'NC II Computer Systems Servicing Trainee',
    company: 'TESDA · Internship',
    date: 'Oct 2023 – Oct 2025 (2 yrs 1 mo)',
    description:
      'Hands-on training in computer hardware assembly, operating system deployment, network setup, and server maintenance.',
    skills: [
      'Installing and Configuring Computer System',
      'Maintain Computer System and Networks',
      'Setting up Computer Networks',
      'Setting up Computer Servers',
      'Troubleshooting',
    ],
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'coursera-cyber',
    title: 'Coursera Cybersecurity Certificate',
    issuer: 'Google / Coursera',
    image: '/CourseraCyberCert.png',
    caption: 'Professional cybersecurity certification covering security fundamentals, risk, and threat mitigation.',
  },
  {
    id: 'coursera-it',
    title: 'Coursera IT Support Certificate',
    issuer: 'Google / Coursera',
    image: '/CourseraITSupportCert.jpeg',
    caption: 'Foundational IT support skills across troubleshooting, networking, OS administration, and security.',
  },
  {
    id: 'tesda-ncii-cert',
    title: 'National Certificate II (CSS)',
    issuer: 'TESDA Philippines',
    image: '/NCII_Cert.png',
    caption: 'Computer Systems Servicing certification in hardware, networks, servers, and systems maintenance.',
  },
  {
    id: 'cisco-netacad',
    title: 'Net Academy Junior Cybersecurity Path',
    issuer: 'Cisco Networking Academy',
    image: '/NetacadCert.png',
    caption: 'Networking fundamentals and junior cybersecurity analyst career path training.',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: 'Web Development',
    skills: ['CSS', 'JavaScript', 'TypeScript', 'Next.js', 'React', 'Tailwind CSS'],
  },
  {
    category: 'Mobile Development',
    skills: ['Expo', 'React Native'],
  },
  {
    category: 'Database',
    skills: ['PostgreSQL', 'MySQL'],
  },
  {
    category: 'Programming Languages',
    skills: ['Python', 'C++', 'Java', 'PHP', 'Arduino'],
  },
  {
    category: 'DevOps & Tools',
    skills: [
      'Supabase',
      'Docker',
      'Git',
      'GitHub',
      'npm',
      'pnpm',
      'Linux',
      'Vercel',
      'Notion',
      'Railway',
      'Antigravity',
      'VS Code',
      'Postman',
      'PyCharm',
    ],
  },
  {
    category: 'Design',
    skills: ['Figma', 'CapCut', 'Draw.io'],
  },
  {
    category: 'AI Tools',
    skills: ['Gemini', 'Claude', 'Deepseek', 'Kimi', 'Antigravity', 'Cursor'],
  },
  {
    category: 'Office Tools',
    skills: [
      'Google Workspace',
      'Google Docs',
      'Google Sheets',
      'Google Drive',
      'Google Meet',
      'Calendar',
      'Gmail',
      'Microsoft Outlook',
      'WPS Office',
    ],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    level: 'College',
    institution: 'University of Science and Technology of Southern Philippines — Jasaan Campus',
  },
  {
    level: 'Senior High School',
    institution: 'Saint Ignatius Technical College of Tagoloan',
  },
  {
    level: 'Junior High School',
    institution: "Saint Mary's Academy of Jasaan",
  },
  {
    level: 'Elementary',
    institution: 'Saint Louis College Cebu',
  },
];

export const LANGUAGES: LanguageItem[] = [
  { name: 'English', proficiency: 'Full professional proficiency' },
  { name: 'Tagalog', proficiency: 'Professional working proficiency' },
];
