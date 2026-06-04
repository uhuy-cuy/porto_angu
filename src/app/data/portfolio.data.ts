export interface Skill {
  name: string;
  icon: string;
  category: string;
  description: string;
  level: number;
}

export interface Experience {
  period: string;
  title: string;
  company: string;
  descriptions: string[];
  current?: boolean;
}

export interface ContactLink {
  label: string;
  value: string;
  href: string;
  icon: string;
}

export interface SocialLink {
  label: string;
  href: string;
  icon: string;
}

export const PROFILE = {
  name: 'Tahir Wiyan Priyambodo',
  shortName: 'Tahir',
  role: 'Web Developer',
  education: 'Sarjana Informatika',
  university: 'Universitas Dian Nuswantoro (UDINUS)',
  location: 'Grobogan, Jawa Tengah, Indonesia',
  email: 'wiyan091@gmail.com',
  phone: '0822-2049-0991',
  whatsapp: '6282220490991',
  tagline: 'Membangun pengalaman web yang cepat, rapi, dan mudah dipelihara.',
  bio: `Saya adalah Web Developer dengan latar belakang Sarjana Informatika dan pengalaman membangun aplikasi web skala perusahaan maupun proyek mandiri. Fokus saya pada Angular di sisi frontend, integrasi API, serta backend PHP dengan database yang terstruktur.`,
  highlights: [
    'Angular & TypeScript',
    'PHP, Laravel & CodeIgniter',
    'SQL Server & MySQL',
    'UI responsif & aksesibel',
  ],
};

export const SKILLS: Skill[] = [
  {
    name: 'Angular',
    icon: 'angular',
    category: 'Frontend',
    description: 'SPA, routing, reactive forms, dan integrasi API untuk sistem enterprise.',
    level: 90,
  },
  {
    name: 'TypeScript',
    icon: 'typescript',
    category: 'Frontend',
    description: 'Tipisasi kuat, maintainability, dan pola arsitektur yang konsisten.',
    level: 88,
  },
  {
    name: 'HTML, CSS & JavaScript',
    icon: 'web',
    category: 'Frontend',
    description: 'Layout responsif, animasi halus, dan fondasi UI modern.',
    level: 92,
  },
  {
    name: 'PHP & Laravel',
    icon: 'php',
    category: 'Backend',
    description: 'REST API, MVC, autentikasi, dan modul bisnis skala menengah.',
    level: 85,
  },
  {
    name: 'CodeIgniter 4',
    icon: 'code',
    category: 'Backend',
    description: 'Aplikasi ringan dengan performa tinggi dan struktur MVC jelas.',
    level: 82,
  },
  {
    name: 'SQL Server & MySQL',
    icon: 'database',
    category: 'Database',
    description: 'Desain skema, query optimization, dan reporting data.',
    level: 84,
  },
];

export const EXPERIENCES: Experience[] = [
  {
    period: '2026 — Sekarang',
    title: 'Full Stack Web Developer',
    company: 'Citra Borneo Indah Group',
    current: true,
    descriptions: [
      'Mengembangkan dan maintenance sistem HRIS berbasis web dengan Angular, PHP, dan MySQL.',
      'Membangun fitur approval workflow, master data, monitoring, dan reporting internal.',
      'Perbaikan bug, optimasi performa, serta dukungan teknis kepada pengguna sistem.',
    ],
  },
  {
    period: '2024 — 2026',
    title: 'Full Stack Web Developer',
    company: 'Multindo Auto Finance',
    descriptions: [
      'Maintenance sistem internal menggunakan PHP, SQL Server, dan JavaScript.',
      'Support user, penanganan insiden, serta pengembangan fitur baru.',
      'Migrasi dan peningkatan efisiensi proses operasional perusahaan.',
    ],
  },
  {
    period: '2022 — Sekarang',
    title: 'Freelance Web Developer',
    company: 'Independent',
    descriptions: [
      'Company profile, sistem CRUD, dan aplikasi Laravel, CI4, hingga Next.js.',
      'Solusi cepat, ringan, dan disesuaikan dengan kebutuhan klien.',
    ],
  },
  {
    period: '2020 — 2024',
    title: 'Mahasiswa Teknik Informatika',
    company: 'Universitas Dian Nuswantoro (UDINUS)',
    descriptions: [
      'Mempelajari pemrograman, basis data, dan pengembangan web dari dasar hingga lanjutan.',
      'Aktif mengerjakan proyek berbasis PHP, JavaScript, dan database.',
    ],
  },
];

export const CONTACT_LINKS: ContactLink[] = [
  {
    label: 'Email',
    value: PROFILE.email,
    href: `https://mail.google.com/mail/?view=cm&to=${PROFILE.email}`,
    icon: 'mail',
  },
  {
    label: 'WhatsApp',
    value: PROFILE.phone,
    href: `https://wa.me/${PROFILE.whatsapp}`,
    icon: 'whatsapp',
  },
  {
    label: 'Lokasi',
    value: PROFILE.location,
    href: 'https://www.google.com/maps?q=Grobogan,+Jawa+Tengah,+Indonesia',
    icon: 'location',
  },
];

export const SOCIAL_LINKS: SocialLink[] = [
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/tahir-wiyan-priyambodo-0a18b7314',
    icon: 'linkedin',
  },
  {
    label: 'Instagram',
    href: 'https://www.instagram.com/tahirwiyann',
    icon: 'instagram',
  },
  {
    label: 'WhatsApp',
    href: `https://wa.me/${PROFILE.whatsapp}`,
    icon: 'whatsapp',
  },
];

export const NAV_ITEMS = [
  { id: 'about', label: 'Tentang' },
  { id: 'skills', label: 'Keahlian' },
  { id: 'experience', label: 'Pengalaman' },
  { id: 'contact', label: 'Kontak' },
];
