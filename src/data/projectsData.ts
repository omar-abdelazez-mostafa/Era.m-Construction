import type { Language } from './siteConfig';

export interface ProjectItem {
  id: string;
  plateNumber: string;
  image: string;
  isPlaceholder: boolean;
  title: Record<Language, string>;
  location: Record<Language, string>;
  category: Record<Language, string>;
  description: Record<Language, string>;
}

export const projectsData: ProjectItem[] = [
  {
    id: 'al-sheikh-allam-youth-center',
    plateNumber: '01',
    image: '/images/projects/al-sheikh-allam-youth-center.jpg',
    isPlaceholder: false,
    title: {
      ar: 'مركز شباب الشيخ علام',
      en: 'Al-Sheikh Allam Youth Center',
    },
    location: {
      ar: 'سوهاج، مصر',
      en: 'Sohag, Egypt',
    },
    category: {
      ar: 'تصميم وتخطيط متكامل',
      en: 'Masterplanning & Design',
    },
    description: {
      ar: 'على مساحة 8300 متر مربع، يحتوي على جيم وملاعب كرة وحمام سباحة ومبنى إداري وحديقة عامة وكافتيريا وباركينج.',
      en: 'Spanning 8,300 m², featuring a gym, football pitches, swimming pool, administrative building, public garden, cafeteria, and parking.',
    },
  },
  {
    id: 'neo-classic-villa',
    plateNumber: '02',
    image: '/images/projects/neo-classic-villa.jpg',
    isPlaceholder: false,
    title: {
      ar: 'فيلا نيو كلاسيك',
      en: 'Neo-Classic Villa',
    },
    location: {
      ar: 'سوهاج، مصر',
      en: 'Sohag, Egypt',
    },
    category: {
      ar: 'التصميم المعماري والواجهات',
      en: 'Architectural & Facade',
    },
    description: {
      ar: 'تصميم معماري وواجهة خارجية بطراز نيو كلاسيك على مساحة 700 متر مربع.',
      en: 'Neo-classic residential villa architectural and exterior facade design (Area: 700 m²).',
    },
  },
  {
    id: 'twin-villa',
    plateNumber: '03',
    image: '/images/projects/twin-villa.jpg',
    isPlaceholder: false,
    title: {
      ar: 'توين فيلا',
      en: 'Twin Villa',
    },
    location: {
      ar: 'سوهاج، مصر',
      en: 'Sohag, Egypt',
    },
    category: {
      ar: 'التصميم المعماري والواجهات',
      en: 'Architectural & Facade',
    },
    description: {
      ar: 'تصميم واجهة معمارية متكاملة لمشروع توين فيلا سكني.',
      en: 'Integrated architectural and facade design for a residential twin villa.',
    },
  },
  {
    id: 'villa-house',
    plateNumber: '04',
    image: '/images/projects/villa-house.jpg',
    isPlaceholder: false,
    title: {
      ar: 'منزل فيلا',
      en: 'Villa House',
    },
    location: {
      ar: 'سوهاج، مصر',
      en: 'Sohag, Egypt',
    },
    category: {
      ar: 'التصميم المعماري',
      en: 'Residential Design',
    },
    description: {
      ar: 'تصميم معماري وواجهة سكنية على مساحة 150 متر مربع.',
      en: 'Residential architectural and facade design (Area: 150 m²).',
    },
  },
  {
    id: 'neo-classic-house',
    plateNumber: '05',
    image: '/images/projects/neo-classic-house.jpg',
    isPlaceholder: false,
    title: {
      ar: 'منزل نيو كلاسيك',
      en: 'Neo-Classic House',
    },
    location: {
      ar: 'سوهاج، مصر',
      en: 'Sohag, Egypt',
    },
    category: {
      ar: 'التصميم المعماري والواجهات',
      en: 'Architectural & Facade',
    },
    description: {
      ar: 'تصميم واجهة سكنية بطراز نيو كلاسيك على مساحة 135 متر مربع.',
      en: 'Neo-classic residential house architectural design (Area: 135 m²).',
    },
  },
  {
    id: 'modern-house',
    plateNumber: '06',
    image: '/images/projects/modern-house.jpg',
    isPlaceholder: false,
    title: {
      ar: 'منزل مودرن',
      en: 'Modern House',
    },
    location: {
      ar: 'سوهاج، مصر',
      en: 'Sohag, Egypt',
    },
    category: {
      ar: 'التصميم المعماري الحديث',
      en: 'Modern Architecture',
    },
    description: {
      ar: 'تصميم معماري وواجهة خارجية حديثة بمبنى سكني.',
      en: 'Contemporary architectural and exterior facade design for a residential building.',
    },
  },
  {
    id: 'structural-design-execution',
    plateNumber: '07',
    image: '/images/projects/structural-design-execution.jpg',
    isPlaceholder: false,
    title: {
      ar: 'تصميم إنشائي وتنفيذ',
      en: 'Structural Design & Execution',
    },
    location: {
      ar: 'سوهاج، مصر',
      en: 'Sohag, Egypt',
    },
    category: {
      ar: 'التصميم الإنشائي والتنفيذ',
      en: 'Structural & Execution',
    },
    description: {
      ar: 'أعمال التصميم الإنشائي والتنفيذ الميداني وفق الكود المصري.',
      en: 'Structural engineering design and site execution in compliance with the Egyptian code.',
    },
  },
  {
    id: 'engineering-poster',
    plateNumber: '08',
    image: '/images/projects/engineering-poster.jpg',
    isPlaceholder: false,
    title: {
      ar: 'لوحة عرض هندسية',
      en: 'Engineering Presentation Poster',
    },
    location: {
      ar: 'سوهاج، مصر',
      en: 'Sohag, Egypt',
    },
    category: {
      ar: 'العرض الهندسي',
      en: 'Engineering Board',
    },
    description: {
      ar: 'لوحة عرض تعكس الهوية والخدمات الهندسية للمكتب.',
      en: 'Presentation board highlighting the office engineering services and identity.',
    },
  },
];
