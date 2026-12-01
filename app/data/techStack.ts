export interface TechInfo {
  id: string
  name: string
  category: string
  description: string
  color: string
  shortCode: string
}

export const TECH_DICTIONARY: Record<string, TechInfo> = {
  laravel: {
    id: 'laravel',
    name: 'Laravel',
    category: 'Backend Framework',
    description:
      'Framework PHP berbasis arsitektur MVC untuk membangun aplikasi web dan REST API yang terstruktur, aman, dan mudah diskalakan.',
    color: '#FF2D20',
    shortCode: 'Lv',
  },
  php: {
    id: 'php',
    name: 'PHP',
    category: 'Server-side Language',
    description:
      'Bahasa pemrograman backend yang andal untuk memproses logika bisnis server, autentikasi, dan integrasi database relasional.',
    color: '#777BB4',
    shortCode: 'PHP',
  },
  go: {
    id: 'go',
    name: 'Go (Golang)',
    category: 'Backend & Concurrency',
    description:
      'Bahasa pemrograman modern dari Google yang dikompilasi sangat cepat, efisien memori, dan unggul dalam concurrency untuk layanan berkinerja tinggi.',
    color: '#00ADD8',
    shortCode: 'Go',
  },
  'rest-api': {
    id: 'rest-api',
    name: 'REST API',
    category: 'API Architecture',
    description:
      'Standar komunikasi antar-layanan berbasis HTTP/JSON yang bersih dan stateless untuk menghubungkan backend dengan web maupun mobile app.',
    color: '#0EA5E9',
    shortCode: 'API',
  },
  'vue-nuxt': {
    id: 'vue-nuxt',
    name: 'Vue / Nuxt.js',
    category: 'Frontend & SSR',
    description:
      'Ekosistem frontend reaktif berbasis komponen dengan dukungan Server-Side Rendering (SSR) untuk antarmuka cepat dan SEO-friendly.',
    color: '#00DC82',
    shortCode: 'Vx',
  },
  react: {
    id: 'react',
    name: 'React',
    category: 'UI Library',
    description:
      'Library JavaScript populer berbasis komponen deklaratif untuk membangun antarmuka pengguna modern yang interaktif dan modular.',
    color: '#38BDF8',
    shortCode: 'Re',
  },
  'tailwind-css': {
    id: 'tailwind-css',
    name: 'Tailwind CSS',
    category: 'Utility-First Styling',
    description:
      'Framework CSS utility-first yang mempercepat perancangan UI modern yang konsisten, responsif, dan presisi tanpa bloat CSS.',
    color: '#06B6D4',
    shortCode: 'Tw',
  },
  'codeigniter-4': {
    id: 'codeigniter-4',
    name: 'CodeIgniter 4',
    category: 'PHP Framework',
    description:
      'Framework PHP ringan berkinerja tinggi dengan jejak memori kecil, ideal untuk sistem institusional yang stabil dan cepat.',
    color: '#EF4444',
    shortCode: 'CI4',
  },
  'system-architecture': {
    id: 'system-architecture',
    name: 'System Architecture',
    category: 'Software Engineering',
    description:
      'Perancangan struktur sistem menyeluruh—mulai dari alur data, pemisahan modul, hingga skalabilitas jangka panjang aplikasi.',
    color: '#8B5CF6',
    shortCode: 'Sys',
  },
  'database-design': {
    id: 'database-design',
    name: 'Database Design',
    category: 'Data Modeling',
    description:
      'Perancangan skema tabel relasional yang ternormalisasi, terindeks baik, dan menjaga integritas data agar query tetap optimal.',
    color: '#F59E0B',
    shortCode: 'DB',
  },
  erd: {
    id: 'erd',
    name: 'ERD',
    category: 'Data Blueprint',
    description:
      'Entity-Relationship Diagram untuk memetakan entitas, relasi, dan kardinalitas data sebelum implementasi database produksi.',
    color: '#F59E0B',
    shortCode: 'ERD',
  },
  'linux-server': {
    id: 'linux-server',
    name: 'Linux Server',
    category: 'Infrastructure & Deploy',
    description:
      'Pengelolaan server berbasis Linux untuk deployment aplikasi produksi, konfigurasi web server, permission, dan stabilitas layanan.',
    color: '#334155',
    shortCode: 'Lnx',
  },
  'smtp-email': {
    id: 'smtp-email',
    name: 'SMTP Email',
    category: 'Service Integration',
    description:
      'Integrasi protokol pengiriman email otomatis dan terenkripsi untuk verifikasi akun, notifikasi sistem, serta reset kata sandi aman.',
    color: '#EC4899',
    shortCode: 'Mail',
  },
  security: {
    id: 'security',
    name: 'Security',
    category: 'App Protection',
    description:
      'Penerapan praktik keamanan seperti validasi berlapis, proteksi CSRF/XSS, hashing kredensial, dan Activity Log untuk audit sistem.',
    color: '#10B981',
    shortCode: 'Sec',
  },
  'qr-code': {
    id: 'qr-code',
    name: 'QR-Code',
    category: 'Automation Feature',
    description:
      'Generasi dan pemindaian kode QR dinamis untuk mempercepat proses check-in tamu dan verifikasi identitas secara instan.',
    color: '#6366F1',
    shortCode: 'QR',
  },
  chatbot: {
    id: 'chatbot',
    name: 'Chatbot',
    category: 'Interactive Assistant',
    description:
      'Asisten percakapan otomatis terintegrasi untuk menjawab pertanyaan umum (FAQ) pengunjung secara real-time tanpa antrean.',
    color: '#FF7A00',
    shortCode: 'Bot',
  },
  'real-time': {
    id: 'real-time',
    name: 'Real-time',
    category: 'Live Processing',
    description:
      'Pemrosesan dan sinkronisasi data seketika seperti tangkapan foto langsung, validasi status, dan pembaruan log tanpa jeda.',
    color: '#14B8A6',
    shortCode: 'RT',
  },
  'ui-ux-design': {
    id: 'ui-ux-design',
    name: 'UI/UX Design',
    category: 'Product Design',
    description:
      'Perancangan antarmuka intuitif yang memprioritaskan kemudahan navigasi, keterbacaan visual, dan kenyamanan pengguna.',
    color: '#EC4899',
    shortCode: 'UI',
  },
  fullstack: {
    id: 'fullstack',
    name: 'Fullstack',
    category: 'End-to-End Delivery',
    description:
      'Pengembangan menyeluruh dari perancangan UI di sisi klien hingga logika server, API, dan manajemen basis data.',
    color: '#1D1D1F',
    shortCode: 'FS',
  },
  'git-github': {
    id: 'git-github',
    name: 'Git & GitHub',
    category: 'Version Control',
    description:
      'Sistem kontrol versi untuk melacak perubahan kode, manajemen branch, dan kolaborasi tim pengembangan secara teratur.',
    color: '#24292F',
    shortCode: 'Git',
  },
}

const ALIAS_MAP: Record<string, string> = {
  laravel: 'laravel',
  php: 'php',
  'go (golang)': 'go',
  golang: 'go',
  go: 'go',
  'rest api': 'rest-api',
  'vue / nuxt.js': 'vue-nuxt',
  'vue/nuxt.js': 'vue-nuxt',
  'nuxt.js': 'vue-nuxt',
  vue: 'vue-nuxt',
  react: 'react',
  'tailwind css': 'tailwind-css',
  tailwindcss: 'tailwind-css',
  'codeigniter 4': 'codeigniter-4',
  'system architecture': 'system-architecture',
  'database design': 'database-design',
  erd: 'erd',
  'linux server': 'linux-server',
  'smtp email': 'smtp-email',
  security: 'security',
  'qr-code': 'qr-code',
  chatbot: 'chatbot',
  'real-time': 'real-time',
  'ui/ux design': 'ui-ux-design',
  fullstack: 'fullstack',
  'git & github': 'git-github',
}

export function resolveTechInfo(label: string): TechInfo {
  const key = ALIAS_MAP[label.trim().toLowerCase()]
  if (key && TECH_DICTIONARY[key]) {
    return TECH_DICTIONARY[key]
  }
  return {
    id: label.toLowerCase().replace(/\s+/g, '-'),
    name: label,
    category: 'Tech Stack',
    description: `${label} digunakan dalam pengembangan sistem untuk menghadirkan performa, keandalan, dan pengalaman pengguna yang optimal.`,
    color: '#FF7A00',
    shortCode: label.slice(0, 2).toUpperCase(),
  }
}

export interface TechGroupCategory {
  title: string
  subtitle: string
  items: string[]
}

export const CORE_TECH_GROUPS: TechGroupCategory[] = [
  {
    title: 'Backend & API Engineering',
    subtitle: 'Fondasi logika server, keamanan, dan integrasi layanan',
    items: ['Laravel', 'PHP', 'Go (Golang)', 'CodeIgniter 4', 'REST API', 'Security'],
  },
  {
    title: 'Frontend & Interface',
    subtitle: 'Antarmuka responsif, modern, dan interaktif',
    items: ['Vue / Nuxt.js', 'React', 'Tailwind CSS', 'UI/UX Design'],
  },
  {
    title: 'Architecture & Infrastructure',
    subtitle: 'Desain data, manajemen server, hingga deployment produksi',
    items: ['System Architecture', 'Database Design', 'ERD', 'Linux Server', 'SMTP Email', 'Git & GitHub'],
  },
]
