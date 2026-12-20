// Source unique de vérité pour les données vérifiées du portfolio
import type {
  Project,
  Experience,
  EducationItem,
  SkillGroup,
  NavItem,
  SocialLink,
} from '@/types';

export const NAV_ITEMS: NavItem[] = [
  { id: 'about', href: '#about', translationKey: 'nav.about' },
  { id: 'skills', href: '#skills', translationKey: 'nav.skills' },
  { id: 'projects', href: '#projects', translationKey: 'nav.projects' },
  { id: 'experience', href: '#experience', translationKey: 'nav.experience' },
  { id: 'education', href: '#education', translationKey: 'nav.education' },
];

export const SOCIAL_LINKS: SocialLink[] = [
  {
    platform: 'Email',
    label: 'mubarake.aderemou@epitech.eu',
    url: 'mailto:mubarake.aderemou@epitech.eu',
  },
  {
    platform: 'GitHub',
    label: 'github.com/Mubarake-sudo',
    url: 'https://github.com/Mubarake-sudo',
  },
  {
    platform: 'LinkedIn',
    label: 'linkedin.com/in/mubarake-aderemou',
    url: 'https://www.linkedin.com/in/mubarake-aderemou-25a05a417/',
  },
  {
    platform: 'Portfolio',
    label: 'portfolio-khaki-iota-91.vercel.app',
    url: 'https://portfolio-khaki-iota-91.vercel.app/',
  },
];

// Compétences classées par domaine, sans pourcentages ni niveaux arbitraires
export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'frontend',
    index: '01',
    items: [
      'HTML',
      'CSS',
      'JavaScript',
      'TypeScript',
      'React',
      'Vue.js',
      'Tailwind CSS',
      'Bootstrap',
    ],
  },
  {
    id: 'backend',
    index: '02',
    items: ['PHP', 'Laravel', 'Python', 'Django', 'Flask', 'Node.js', 'NestJS'],
  },
  {
    id: 'mobile',
    index: '03',
    items: ['Flutter', 'Dart'],
  },
  {
    id: 'databases',
    index: '04',
    items: ['MySQL', 'MongoDB', 'PostgreSQL'],
  },
  {
    id: 'tools',
    index: '05',
    items: ['Git', 'GitHub'],
  },
];

// Projets professionnels (clients) puis projets académiques et personnels
export const PROJECTS: Project[] = [
  {
    id: 'print-tech-studio',
    index: '01',
    title: 'PRINT-TECH STUDIO',
    translationKey: 'projects.items.printTech',
    kind: 'professional',
    platform: 'web',
    technologies: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'GSAP', 'Lenis'],
    demo: 'https://print-tech-studio.vercel.app/',
    image: '/images/projects/print-tech-studio.png',
  },
  {
    id: 'jb-creation',
    index: '02',
    title: 'JB CREATION',
    translationKey: 'projects.items.jbCreation',
    kind: 'professional',
    platform: 'web',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    demo: 'https://jb-creation-five.vercel.app/',
    image: '/images/projects/jb-creation.png',
  },
  {
    id: 'linkora',
    index: '03',
    title: 'LINKORA',
    translationKey: 'projects.items.linkora',
    kind: 'academic',
    platform: 'web',
    technologies: ['Laravel', 'Vue.js', 'MySQL', 'Tailwind CSS'],
    demo: 'https://yowl-lyart.vercel.app/',
    image: '/Linkora — Social URL Platform.png',
  },
  {
    id: 'transfer-online',
    index: '04',
    title: 'TRANSFER ONLINE',
    translationKey: 'projects.items.transferOnline',
    kind: 'academic',
    platform: 'mobile',
    technologies: ['Flutter', 'Dart'],
  },
  {
    id: 'mycontacts',
    index: '05',
    title: 'MYCONTACTS',
    translationKey: 'projects.items.mycontacts',
    kind: 'academic',
    platform: 'web',
    technologies: ['Vue.js', 'REST API', 'Tailwind CSS'],
    demo: 'https://contact-api-mubadev.vercel.app/contacts',
    image: '/Contact api.png',
  },
  {
    id: 'vortexads',
    index: '06',
    title: 'VORTEXADS',
    translationKey: 'projects.items.vortexads',
    kind: 'academic',
    platform: 'web',
    technologies: ['Laravel', 'PHP', 'MySQL', 'Bootstrap'],
    image: '/VortexADS au lieu de FreeADS.png',
  },
  {
    id: 'furniture-shop',
    index: '07',
    title: 'FURNITURE SHOP',
    translationKey: 'projects.items.furnitureShop',
    kind: 'academic',
    platform: 'web',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    demo: 'https://boutique-e-commerce-statique.vercel.app/',
    image: '/Furniture Shop.png',
  },
  {
    id: 'post-it',
    index: '08',
    title: 'POST-IT',
    translationKey: 'projects.items.postIt',
    kind: 'academic',
    platform: 'web',
    technologies: ['Vue.js', 'TypeScript', 'REST API', 'Tailwind CSS'],
    demo: 'https://post-it-phithree.vercel.app/',
    image: '/post It.png',
  },
  {
    id: 'concert-booking',
    index: '09',
    title: 'CONCERT BOOKING PLATFORM',
    translationKey: 'projects.items.concertBooking',
    kind: 'academic',
    platform: 'web',
    technologies: ['NestJS', 'MongoDB', 'TypeScript'],
  },
];

// Parcours professionnel — Orange actuel (missions évolutives) + expériences réelles vérifiées
export const EXPERIENCES: Experience[] = [
  {
    id: 'orange',
    index: '01',
    company: 'ORANGE',
    translationKey: 'experience.items.orange',
    current: true,
  },
  {
    id: 'btas',
    index: '02',
    company: 'BTAS / BAMBA SERVICES',
    translationKey: 'experience.items.btas',
  },
  {
    id: 'moobicom',
    index: '03',
    company: 'MOOBICOM',
    translationKey: 'experience.items.moobicom',
  },
];

// Formations et certifications vérifiées
export const EDUCATION_ITEMS: EducationItem[] = [
  {
    id: 'python-essentials-1',
    year: '2026',
    translationKey: 'education.items.python',
    type: 'certification',
  },
  {
    id: 'wecode',
    year: '2026',
    translationKey: 'education.items.wecode',
    type: 'program',
  },
  {
    id: 'bts',
    year: '2025',
    translationKey: 'education.items.bts',
    type: 'diploma',
  },
  {
    id: 'bac',
    year: '2022',
    translationKey: 'education.items.bac',
    type: 'diploma',
  },
];
