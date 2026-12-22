export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  shortTitle: string;
  discipline: string;
  year: string;
  client: string;
  role: string;
  image: string;
  accent: string;
  summary: string;
  highlights: string[];
  metrics: { label: string; value: string }[];
}

export interface SkillCardMeta {
  code: string;
  title: string;
  stack: string;
  icon: 'frontend' | 'backend' | 'database' | 'erp' | 'motion' | 'ai';
}

export interface SkillItem {
  id: string;
  index: string;
  title: string;
  category: string;
  stack: string;
  icon: 'frontend' | 'backend' | 'database' | 'erp' | 'motion' | 'ai';
  image: string;
  summary: string;
  tools: string[];
  capabilities: string[];
  relatedProjectIds: string[];
}

export interface FloatingCardSpec {
  key: string;
  kind: 'project' | 'satellite';
  projectIndex?: number;
  skillIndex?: number;
  title?: string;
  motif?: 'glyph' | 'bars' | 'prism' | 'ring' | 'code' | 'grid';
  image?: string;
  skill?: SkillCardMeta;
  badge?: string;
  w: number;
  h: number;
  // Stage 1: Wide orbital constellation around Hero Portrait & Identity
  lx: number;
  ly: number;
  lrot: number;
  blur: number;
  opacity: number;
  bobDur: number;
  bobDelay: number;
  bobX: number;
  bobY: number;
  bobRot: number;
  // Stage 2: Organic curved sweep downward toward emerging 3D Ring
  mx: number;
  my: number;
  mrotZ: number;
  mrotY: number;
  mscale: number;
  cz: number;
  // Stage 3: Docked directly onto front/side arc of the 3D Ring Carousel
  rx: number;
  ry: number;
  rrot: number;
}

export interface RingPlate {
  slot: number;
  angleDeg: number;
  project?: ProjectItem;
  tone?: string;
  accent?: string;
}

export const PROJECTS: ProjectItem[] = [
  {
    id: 'planforge',
    index: '01',
    title: 'PlanForge',
    shortTitle: 'PLANFORGE',
    discipline: 'AI Product Spec & Kanban Suite',
    year: 'Curated',
    client: 'PRD & Execution Suite',
    role: 'Fullstack & UI/UX Engineer',
    image: '/assets/real-planforge.jpg',
    accent: '#6366F1',
    summary:
      'Aplikasi web pembuat PRD (Product Requirements Document) otomatis dan Kanban Board siap garap AI untuk mengubah ide mentah menjadi spesifikasi sistem, batasan MVP, dan task list terstruktur.',
    highlights: [
      'Generator PRD instan dari deskripsi ide maupun mode form manual dengan template codebase siap pakai.',
      'Integrasi workflow AI key untuk sinkronisasi spesifikasi ke Cursor, Windsurf, atau Claude Code.',
      'Dilengkapi tampilan Kanban Board visual guna memantau progres implementasi produk end-to-end.',
    ],
    metrics: [
      { label: 'OUTPUT', value: 'PRD + Board' },
      { label: 'MODE', value: 'AI + Manual' },
      { label: 'STATUS', value: 'Shipped' },
    ],
  },
  {
    id: 'zalora-ci4',
    index: '02',
    title: 'Zalora CI4',
    shortTitle: 'ZALORA',
    discipline: 'CodeIgniter 4 · MySQL · Fashion E-Commerce',
    year: 'Curated',
    client: 'Fashion E-Commerce Rebuild',
    role: 'Fullstack PHP Developer',
    image: '/assets/real-zalora.jpg',
    accent: '#E10600',
    summary:
      'Rebuild platform fashion e-commerce bergaya Zalora dengan CodeIgniter 4 dan MySQL, lengkap dari katalog produk, keranjang AJAX, transaksi checkout, hingga dashboard admin.',
    highlights: [
      'Arsitektur MVC lengkap dengan 7 model relasional (User, Category, Product, Cart, Order, OrderItem, Payment).',
      'Sistem autentikasi dan otorisasi berbasis role menggunakan AuthFilter & AdminFilter.',
      'Halaman beranda, filter katalog, riwayat order customer, dan CRUD admin dengan Bootstrap 5 & jQuery AJAX.',
    ],
    metrics: [
      { label: 'STACK', value: 'CI4 + MySQL' },
      { label: 'MODELS', value: '7 Tables' },
      { label: 'STATUS', value: 'Shipped' },
    ],
  },
  {
    id: 'beli-digicam',
    index: '03',
    title: 'beli·digicam',
    shortTitle: 'DIGICAM',
    discipline: 'Next.js 15 · Supabase · UI/UX',
    year: 'Curated',
    client: 'Catalog & Gallery Web App',
    role: 'Fullstack & UI/UX Designer',
    image: '/assets/real-digicam.jpg',
    accent: '#C9D1D9',
    summary:
      'Platform katalog dan galeri digital terstruktur untuk kolektor kamera digital klasik (digicam), dibangun dengan hierarki Brand → Model → Kelengkapan & Galeri EXIF.',
    highlights: [
      'Pencarian instan model/merek kamera plus Lightbox galeri foto lengkap dengan metadata EXIF.',
      'Autentikasi berbasis peran untuk Admin (CRUD Brand, Model, multi-upload gambar) dan Pelanggan.',
      'Dual-mode backend mendukung penuh Supabase (PostgreSQL, Auth, Storage, RLS) serta Demo Fallback.',
    ],
    metrics: [
      { label: 'FRAMEWORK', value: 'Next.js 15' },
      { label: 'BACKEND', value: 'Supabase' },
      { label: 'STATUS', value: 'Shipped' },
    ],
  },
  {
    id: 'sangrai-kita',
    index: '04',
    title: 'Sangrai Kita ERP',
    shortTitle: 'SANGRAI',
    discipline: 'Odoo Community · E-Commerce & ERP',
    year: 'Curated',
    client: 'Tugas Besar ERP · Bandung',
    role: 'ERP & Web Configurator',
    image: '/assets/real-sangrai.jpg',
    accent: '#E57D3E',
    summary:
      'Website e-commerce dan sistem ERP Odoo Community untuk roastery kopi Sangrai Kita Bandung dengan pemantauan stok real-time, pembelian, penjualan, serta faktur otomatis.',
    highlights: [
      'Integrasi end-to-end antara etalase web toko, keranjang belanja, Sales Order, dan Invoice.',
      'Konfigurasi modul Inventory, Purchase (RFQ/PO/Vendor Bill), serta reordering rules otomatis.',
      'Kustomisasi halaman beranda, katalog biji kopi Nusantara, dan identitas visual roastery.',
    ],
    metrics: [
      { label: 'PLATFORM', value: 'Odoo CE' },
      { label: 'MODULES', value: 'Web + ERP' },
      { label: 'STATUS', value: 'Shipped' },
    ],
  },
  {
    id: 'zona-ilmu',
    index: '05',
    title: 'Zona Ilmu LMS',
    shortTitle: 'ZONA ILMU',
    discipline: 'Next.js 14 · Interactive EdTech LMS',
    year: 'Curated',
    client: 'FKIP UNJA · Matematika SMP',
    role: 'Frontend & LMS Developer',
    image: '/assets/real-zona-ilmu.jpg',
    accent: '#7FA6E0',
    summary:
      'Media belajar Matematika SMP dan bangun ruang berbasis etnomatematika Rumah Adat Jambi (Kajang Lako & Putro Retno) dengan Lab AR 3D, kuis, dan game interaktif.',
    highlights: [
      'Modul materi terstruktur (Tabung, Prisma, Kubus, Balok, Lingkaran) dengan eksplorasi interaktif.',
      'Mendukung ekspor ke 3 output: deploy web Next.js, file offline single-HTML, dan embed Google Sites.',
      'Dilengkapi fitur audio latar, rangkuman, latihan soal, serta navigasi cepat untuk siswa.',
    ],
    metrics: [
      { label: 'FRAMEWORK', value: 'Next.js 14' },
      { label: 'OUTPUTS', value: '3 Formats' },
      { label: 'STATUS', value: 'Shipped' },
    ],
  },
  {
    id: 'dynamic-island',
    index: '06',
    title: 'Dynamic Island Desktop',
    shortTitle: 'ISLAND',
    discipline: 'Electron · React · Windows Utility',
    year: 'Curated',
    client: 'Windows Desktop Utility',
    role: 'Creator & Frontend Engineer',
    image: '/assets/real-dynamic-island.jpg',
    accent: '#34D399',
    summary:
      'Floating Dynamic Island untuk laptop Windows berbasis Electron & React yang menyatukan kontrol Spotify, Timer, Kalender, System monitor, serta modul AI assistant.',
    highlights: [
      'Ekspansi halus dari pill ringkas di tepi atas layar menjadi panel kontrol penuh (Spotify, Timer, Calendar, System, AI).',
      'Desain kaca gelap dengan indikator jam real-time, slider volume, dan kontrol media responsif.',
      'Dibangun dengan Vite, React, Tailwind CSS, dan Electron agar ringan berjalan di latar belakang Windows.',
    ],
    metrics: [
      { label: 'RUNTIME', value: 'Electron' },
      { label: 'PLATFORM', value: 'Windows' },
      { label: 'STATUS', value: 'Shipped' },
    ],
  },
];

export const SKILLS: SkillItem[] = [
  {
    id: 'frontend',
    index: '01',
    title: 'Frontend & UI',
    category: 'Interface Engineering',
    stack: 'React · Next.js · TS',
    icon: 'frontend',
    image: '/assets/skill-frontend.jpg',
    summary:
      'Merancang dan membangun antarmuka web modern yang cepat, responsif, dan terasa taktil dengan perhatian kuat pada hierarki visual, tipografi, serta detail interaksi.',
    tools: ['React', 'Next.js 15', 'TypeScript', 'Tailwind CSS', 'Vite'],
    capabilities: [
      'Arsitektur komponen reusable dengan state management bersih dan performa rendering stabil.',
      'Implementasi desain sistem responsif dari desktop lebar hingga layar ponsel tanpa layout shift.',
      'Penerapan aksesibilitas dasar seperti navigasi keyboard, kontras teks, dan semantic markup.',
    ],
    relatedProjectIds: ['planforge', 'beli-digicam', 'zona-ilmu'],
  },
  {
    id: 'backend',
    index: '02',
    title: 'Backend & PHP',
    category: 'Server & Architecture',
    stack: 'CodeIgniter 4 · Node',
    icon: 'backend',
    image: '/assets/skill-backend.jpg',
    summary:
      'Mengembangkan logika server, autentikasi berbasis peran, dan alur transaksi end-to-end menggunakan pola MVC terstruktur serta integrasi AJAX/API yang rapi.',
    tools: ['CodeIgniter 4', 'PHP', 'Node.js', 'REST API', 'Auth & Role Filter'],
    capabilities: [
      'Pemodelan arsitektur MVC lengkap untuk katalog, keranjang belanja, order, dan panel admin.',
      'Proteksi route dan otorisasi pengguna berbasis role menggunakan filter/middleware.',
      'Integrasi endpoint asynchronous (jQuery AJAX / fetch) agar interaksi terasa instan.',
    ],
    relatedProjectIds: ['zalora-ci4', 'beli-digicam'],
  },
  {
    id: 'database',
    index: '03',
    title: 'Database & Cloud',
    category: 'Data & Storage',
    stack: 'Supabase · MySQL',
    icon: 'database',
    image: '/assets/skill-database.jpg',
    summary:
      'Menyusun skema basis data relasional, penyimpanan media, dan kebijakan keamanan data agar aplikasi siap dipakai baik di lingkungan lokal maupun cloud.',
    tools: ['Supabase', 'MySQL', 'PostgreSQL', 'Row Level Security', 'Storage'],
    capabilities: [
      'Perancangan relasi antar-tabel (produk, varian, transaksi, pembayaran, hingga galeri).',
      'Konfigurasi autentikasi, bucket storage multi-upload, serta aturan akses RLS di Supabase.',
      'Pola dual-mode backend dengan fallback lokal yang memudahkan demo dan pengujian.',
    ],
    relatedProjectIds: ['beli-digicam', 'zalora-ci4'],
  },
  {
    id: 'erp',
    index: '04',
    title: 'ERP & Systems',
    category: 'Business Operations',
    stack: 'Odoo CE · Inventory',
    icon: 'erp',
    image: '/assets/skill-erp.jpg',
    summary:
      'Menghubungkan alur etalase e-commerce dengan proses operasional bisnis real-time seperti stok gudang, pengadaan barang, penjualan, dan penagihan otomatis.',
    tools: ['Odoo Community', 'Inventory', 'Purchase / RFQ', 'Sales & Invoice', 'E-Commerce'],
    capabilities: [
      'Integrasi langsung dari keranjang toko online menuju Sales Order dan penerbitan Invoice.',
      'Pengaturan alur pembelian (RFQ → PO → Vendor Bill) serta reordering rules otomatis.',
      'Kustomisasi tema dan halaman depan toko sesuai identitas visual merek.',
    ],
    relatedProjectIds: ['sangrai-kita'],
  },
  {
    id: 'motion',
    index: '05',
    title: 'Desktop & 3D',
    category: 'Motion & Utilities',
    stack: 'Electron · GSAP · 3D',
    icon: 'motion',
    image: '/assets/skill-motion.jpg',
    summary:
      'Menciptakan utilitas desktop ringan dan pengalaman web imersif berbasis animasi scroll, kedalaman 3D, pencahayaan atmosferik, serta transisi yang halus.',
    tools: ['Electron', 'GSAP ScrollTrigger', 'Lenis', 'CSS 3D', 'Canvas Lighting'],
    capabilities: [
      'Membangun aplikasi desktop floating Windows berbasis Electron, React, dan Tailwind CSS.',
      'Orkestrasi animasi scroll bertahap, inersia delta-time, dan transformasi 3D GPU-composited.',
      'Merancang efek pencahayaan studio, partikel halus, dan transisi tanpa kedip.',
    ],
    relatedProjectIds: ['dynamic-island'],
  },
  {
    id: 'ai',
    index: '06',
    title: 'AI Workflow',
    category: 'Product Spec & Systems',
    stack: 'PRD · Prompting',
    icon: 'ai',
    image: '/assets/skill-ai.jpg',
    summary:
      'Mengubah ide produk mentah menjadi dokumen spesifikasi (PRD), batasan MVP, dan daftar eksekusi terstruktur yang siap dijalankan dalam alur kerja AI modern.',
    tools: ['PRD Architecture', 'Spec-Driven Dev', 'Kanban Execution', 'Prompt Engineering'],
    capabilities: [
      'Menyusun blueprint fitur, user flow, dan struktur teknis sebelum proses coding dimulai.',
      'Merancang prompt sistematis dan template spesifikasi agar hasil eksekusi konsisten.',
      'Mengelola progres implementasi fitur end-to-end dengan papan Kanban visual.',
    ],
    relatedProjectIds: ['planforge'],
  },
];

// 6 balanced featured cards (3 left, 3 right) flanking the portrait + 6 subtle satellite cards
export const FLOATING_CARDS: FloatingCardSpec[] = [
  // 6 Satellite archival cards
  {
    key: 'sat-01',
    kind: 'satellite',
    motif: 'code',
    badge: 'TypeScript',
    w: 92,
    h: 66,
    lx: -215,
    ly: -242,
    lrot: -4.0,
    blur: 0,
    opacity: 0.94,
    bobDur: 5.8,
    bobDelay: -0.7,
    bobX: 9,
    bobY: 20,
    bobRot: 2.4,
    mx: -325,
    my: 256,
    mrotZ: 0,
    mrotY: 10,
    mscale: 0.92,
    cz: 1,
    rx: -155,
    ry: -145,
    rrot: -5,
  },
  {
    key: 'sat-02',
    kind: 'satellite',
    motif: 'grid',
    badge: 'Tailwind CSS',
    w: 96,
    h: 68,
    lx: 215,
    ly: -234,
    lrot: 3.5,
    blur: 0,
    opacity: 0.94,
    bobDur: 5.5,
    bobDelay: -4.1,
    bobX: -11,
    bobY: 21,
    bobRot: -2.6,
    mx: -195,
    my: 264,
    mrotZ: 0,
    mrotY: 6,
    mscale: 0.92,
    cz: 2,
    rx: 155,
    ry: -145,
    rrot: 5,
  },
  {
    key: 'sat-03',
    kind: 'satellite',
    motif: 'glyph',
    badge: 'PostgreSQL',
    w: 92,
    h: 66,
    lx: -235,
    ly: -112,
    lrot: 2.0,
    blur: 0,
    opacity: 0.92,
    bobDur: 6.7,
    bobDelay: -3.6,
    bobX: -12,
    bobY: 20,
    bobRot: -2.3,
    mx: -65,
    my: 268,
    mrotZ: 0,
    mrotY: 2,
    mscale: 0.92,
    cz: 3,
    rx: -460,
    ry: -20,
    rrot: -12,
  },
  {
    key: 'sat-04',
    kind: 'satellite',
    motif: 'ring',
    badge: 'Bootstrap 5',
    w: 92,
    h: 66,
    lx: 235,
    ly: -108,
    lrot: -3.0,
    blur: 0,
    opacity: 0.92,
    bobDur: 7.1,
    bobDelay: -0.4,
    bobX: 13,
    bobY: 22,
    bobRot: 2.5,
    mx: 65,
    my: 268,
    mrotZ: 0,
    mrotY: -2,
    mscale: 0.92,
    cz: 4,
    rx: 0,
    ry: -160,
    rrot: 0,
  },
  {
    key: 'sat-05',
    kind: 'satellite',
    motif: 'bars',
    badge: 'Git & CLI',
    w: 88,
    h: 64,
    lx: -575,
    ly: -10,
    lrot: -4.2,
    blur: 1.5,
    opacity: 0.68,
    bobDur: 7.4,
    bobDelay: -1.1,
    bobX: 12,
    bobY: 22,
    bobRot: 2.6,
    mx: 195,
    my: 264,
    mrotZ: 0,
    mrotY: -6,
    mscale: 0.92,
    cz: 5,
    rx: -260,
    ry: -120,
    rrot: -10,
  },
  {
    key: 'sat-06',
    kind: 'satellite',
    motif: 'prism',
    badge: 'Figma / UI',
    w: 88,
    h: 64,
    lx: 575,
    ly: -14,
    lrot: 4.0,
    blur: 1.5,
    opacity: 0.68,
    bobDur: 6.9,
    bobDelay: -3.2,
    bobX: -12,
    bobY: 24,
    bobRot: -2.8,
    mx: 325,
    my: 256,
    mrotZ: 0,
    mrotY: -10,
    mscale: 0.92,
    cz: 6,
    rx: 260,
    ry: -120,
    rrot: 10,
  },

  // 6 Featured Hero Project cards (3 left, 3 right) docking straight onto the 3D Ring
  {
    key: 'proj-01',
    kind: 'project',
    projectIndex: 0,
    skillIndex: 0,
    title: '01 · PLANFORGE',
    image: '/assets/real-planforge.jpg',
    skill: {
      code: '01',
      title: 'Frontend & UI',
      stack: 'React · Next.js · TS',
      icon: 'frontend',
    },
    w: 176,
    h: 126,
    lx: -415,
    ly: -195,
    lrot: -3.0,
    blur: 0,
    opacity: 1,
    bobDur: 6.2,
    bobDelay: -0.9,
    bobX: -14,
    bobY: 24,
    bobRot: -2.6,
    mx: -265,
    my: -34,
    mrotZ: 0,
    mrotY: 10,
    mscale: 1.14,
    cz: 13,
    rx: 0,
    ry: 78,
    rrot: 0,
  },
  {
    key: 'proj-02',
    kind: 'project',
    projectIndex: 1,
    skillIndex: 1,
    title: '02 · ZALORA',
    image: '/assets/real-zalora.jpg',
    skill: {
      code: '02',
      title: 'Backend & PHP',
      stack: 'CodeIgniter 4 · Node',
      icon: 'backend',
    },
    w: 176,
    h: 126,
    lx: 415,
    ly: -195,
    lrot: 2.8,
    blur: 0,
    opacity: 1,
    bobDur: 5.9,
    bobDelay: -3.1,
    bobX: 15,
    bobY: 24,
    bobRot: 2.5,
    mx: 0,
    my: -44,
    mrotZ: 0,
    mrotY: 0,
    mscale: 1.16,
    cz: 12,
    rx: 345,
    ry: 32,
    rrot: -5,
  },
  {
    key: 'proj-03',
    kind: 'project',
    projectIndex: 2,
    skillIndex: 2,
    title: '03 · DIGICAM',
    image: '/assets/real-digicam.jpg',
    skill: {
      code: '03',
      title: 'Database & Cloud',
      stack: 'Supabase · MySQL',
      icon: 'database',
    },
    w: 174,
    h: 124,
    lx: -445,
    ly: -8,
    lrot: 2.2,
    blur: 0,
    opacity: 1,
    bobDur: 5.4,
    bobDelay: -2.2,
    bobX: 13,
    bobY: 22,
    bobRot: 2.2,
    mx: 265,
    my: -34,
    mrotZ: 0,
    mrotY: -10,
    mscale: 1.14,
    cz: 11,
    rx: -345,
    ry: 32,
    rrot: 5,
  },
  {
    key: 'proj-04',
    kind: 'project',
    projectIndex: 3,
    skillIndex: 3,
    title: '04 · SANGRAI',
    image: '/assets/real-sangrai.jpg',
    skill: {
      code: '04',
      title: 'ERP & Systems',
      stack: 'Odoo CE · Inventory',
      icon: 'erp',
    },
    w: 174,
    h: 124,
    lx: 445,
    ly: -4,
    lrot: -2.4,
    blur: 0,
    opacity: 1,
    bobDur: 6.5,
    bobDelay: -1.6,
    bobX: -12,
    bobY: 22,
    bobRot: -2.4,
    mx: -265,
    my: 136,
    mrotZ: 0,
    mrotY: 10,
    mscale: 1.14,
    cz: 10,
    rx: 425,
    ry: -28,
    rrot: -8,
  },
  {
    key: 'proj-05',
    kind: 'project',
    projectIndex: 4,
    skillIndex: 4,
    title: '05 · ZONA ILMU',
    image: '/assets/real-zona-ilmu.jpg',
    skill: {
      code: '05',
      title: 'Desktop & 3D',
      stack: 'Electron · GSAP · 3D',
      icon: 'motion',
    },
    w: 172,
    h: 122,
    lx: -375,
    ly: 174,
    lrot: -1.8,
    blur: 0,
    opacity: 1,
    bobDur: 5.6,
    bobDelay: -2.9,
    bobX: 11,
    bobY: 20,
    bobRot: 2.1,
    mx: 0,
    my: 126,
    mrotZ: 0,
    mrotY: 0,
    mscale: 1.16,
    cz: 9,
    rx: -430,
    ry: -24,
    rrot: 4,
  },
  {
    key: 'proj-06',
    kind: 'project',
    projectIndex: 5,
    skillIndex: 5,
    title: '06 · ISLAND',
    image: '/assets/real-dynamic-island.jpg',
    skill: {
      code: '06',
      title: 'AI Workflow',
      stack: 'PRD · Prompting',
      icon: 'ai',
    },
    w: 172,
    h: 122,
    lx: 375,
    ly: 178,
    lrot: 2.0,
    blur: 0,
    opacity: 1,
    bobDur: 6.8,
    bobDelay: -0.5,
    bobX: -11,
    bobY: 20,
    bobRot: -2.2,
    mx: 265,
    my: 136,
    mrotZ: 0,
    mrotY: -10,
    mscale: 1.14,
    cz: 8,
    rx: 260,
    ry: -120,
    rrot: 6,
  },
];

// 6 symmetric featured slots (0°, 60°, 120°, 180°, 240°, 300°) around the 18-slot 3D Ring
const FEATURED_SLOTS = new Map<number, number>([
  [0, 0],
  [3, 1],
  [6, 2],
  [9, 3],
  [12, 4],
  [15, 5],
]);

const TONAL_PLATES = [
  'linear-gradient(145deg, #2d090c 0%, #140304 100%)',
  'linear-gradient(145deg, #f0e6d2 0%, #b89f82 100%)',
  'linear-gradient(145deg, #232d42 0%, #0e131e 100%)',
  'linear-gradient(145deg, #4b2b18 0%, #1a0b06 100%)',
  'linear-gradient(145deg, #27322c 0%, #101714 100%)',
  'linear-gradient(145deg, #621318 0%, #1f0406 100%)',
];

export const RING_TOTAL_SLOTS = 18;

export const RING_PLATES: RingPlate[] = Array.from({ length: RING_TOTAL_SLOTS }, (_, slot) => {
  const angleDeg = (slot / RING_TOTAL_SLOTS) * 360;
  const featuredIdx = FEATURED_SLOTS.get(slot);
  if (featuredIdx !== undefined) {
    return {
      slot,
      angleDeg,
      project: PROJECTS[featuredIdx],
    };
  }
  return {
    slot,
    angleDeg,
    tone: TONAL_PLATES[slot % TONAL_PLATES.length],
    accent: slot % 2 === 0 ? 'rgba(233, 194, 122, 0.25)' : 'rgba(246, 238, 223, 0.16)',
  };
});
