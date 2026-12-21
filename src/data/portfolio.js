export const profile = {
  name: 'Kadek Bayu Dwi Pradnya',
  shortName: 'Bayu',
  logo: 'Bayu.',
  role: 'Full-Stack Web Developer',
  location: 'Bali, Indonesia',
  status: 'Available for Projects / Internship',
  bio: 'Mahasiswa Informatika & Full-Stack Web Developer yang fokus membangun aplikasi web interaktif, skalabel, dan berorientasi pada pengalaman pengguna.',
  avatarUrl:
    '/aku.png',
  avatarFallback: 'https://placehold.co/600x600/0f172a/38bdf8?text=Bayu',
  cvUrl: '/CV-Bayu.pdf',
  socials: {
    github: 'https://github.com/Bayu75',
    githubLabel: 'github.com/Bayu75',
    linkedin: 'https://www.linkedin.com/in/kadekbayu/',
    linkedinLabel: 'Kadek Bayu Dwi Pradnya',
    instagram: 'https://www.instagram.com/kadekbayu322/',
    instagramLabel: 'ᬩᬬᬸ',
    email: 'kadekbayu322@gmail.com',
  },
  quickStats: [
    { label: 'Proyek Web & UI', value: '5+' },
    { label: 'Teknologi Utama', value: '10+' },
    { label: 'Berbasis di', value: 'Bali, ID' },
  ],
}

export const navLinks = [
  { label: 'About', href: '#about', id: 'about' },
  { label: 'Skills', href: '#skills', id: 'skills' },
  { label: 'Projects', href: '#projects', id: 'projects' },
  { label: 'Contact', href: '#contact', id: 'contact' },
]

export const about = {
  badge: 'Tentang Saya',
  heading: 'Menggabungkan Logika Backend yang Kuat dengan Antarmuka yang Intuitif',
  paragraphs: [
    'Halo! Saya Kadek Bayu Dwi Pradnya, akrab disapa Bayu — seorang mahasiswa Informatika dari Bali, Indonesia yang memiliki ketertarikan mendalam pada pengembangan web full-stack.',
    'Saya menikmati seluruh proses pengembangan produk digital: mulai dari merancang antarmuka modern yang bersih di Figma, membangun pengalaman interaktif dengan Vue, React, dan Tailwind CSS, hingga merancang arsitektur API serta basis data yang rapi menggunakan Laravel, PHP, Node.js, dan MySQL.',
  ],
  highlights: [
    {
      title: 'Frontend Modern & Responsif',
      description:
        'Membangun UI interaktif yang cepat, aksesibel, dan nyaman digunakan di berbagai ukuran layar dengan Vue, React, dan Tailwind CSS.',
      icon: 'layout',
    },
    {
      title: 'Backend & Basis Data Skalabel',
      description:
        'Merancang RESTful API, logika bisnis, dan struktur database relasional yang terorganisir dengan Laravel, PHP, Node.js, dan MySQL.',
      icon: 'server',
    },
    {
      title: 'Berorientasi Pengalaman Pengguna',
      description:
        'Menjaga kesederhanaan alur, konsistensi visual, dan performa aplikasi agar setiap fitur terasa ringan dan tepat guna.',
      icon: 'sparkles',
    },
  ],
}

export const skills = [
  { name: 'Vue', category: 'Frontend', key: 'vue' },
  { name: 'React', category: 'Frontend', key: 'react' },
  { name: 'Tailwind CSS', category: 'Styling', key: 'tailwind' },
  { name: 'JavaScript', category: 'Language', key: 'javascript' },
  { name: 'PHP', category: 'Backend', key: 'php' },
  { name: 'Laravel', category: 'Backend', key: 'laravel' },
  { name: 'Node.js', category: 'Backend', key: 'nodejs' },
  { name: 'MySQL', category: 'Database', key: 'mysql' },
  { name: 'Figma', category: 'UI/UX', key: 'figma' },
  { name: 'Git', category: 'Tools', key: 'git' },
]

export const projectCategories = ['All', 'Web App', 'UI/UX']

export const projects = [
  {
    id: 'taniloka',
    title: 'TaniLoka',
    category: 'Web App',
    categories: ['Web App'],
    description:
      'Marketplace pertanian B2B penghubung petani lokal dan bisnis kuliner untuk mempermudah distribusi hasil panen segar secara transparan.',
    tech: ['Laravel', 'MySQL', 'Tailwind CSS'],
    image:
      'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=900&q=80',
    fallbackImage: 'https://placehold.co/900x560/1e293b/38bdf8?text=TaniLoka',
    demoUrl: 'https://taniloka-demo.example.com',
    repoUrl: 'https://github.com/Bayu75/taniloka',
  },
  {
    id: 'kampushub',
    title: 'KampusHUB',
    category: 'Web App',
    categories: ['Web App', 'UI/UX'],
    description:
      'Platform kolaborasi belajar lintas fakultas berbasis AI yang membantu mahasiswa berdiskusi, berbagi materi, dan menyusun rencana belajar.',
    tech: ['React', 'Tailwind CSS'],
    image:
      'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=900&q=80',
    fallbackImage: 'https://placehold.co/900x560/1e293b/38bdf8?text=KampusHUB',
    demoUrl: 'https://kampushub-demo.example.com',
    repoUrl: 'https://github.com/Bayu75/kampushub',
  },
  {
    id: 'siera',
    title: 'SIERA',
    category: 'Web App',
    categories: ['Web App'],
    description:
      'Sistem informasi manajemen berbasis web untuk pengelolaan data operasional, pelaporan terstruktur, dan pemantauan aktivitas tim.',
    tech: ['Laravel', 'MySQL', 'JavaScript'],
    image:
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=900&q=80',
    fallbackImage: 'https://placehold.co/900x560/1e293b/38bdf8?text=SIERA',
    demoUrl: 'https://siera-demo.example.com',
    repoUrl: 'https://github.com/Bayu75/siera',
  },
  {
    id: 'kubi',
    title: 'KUBI',
    category: 'UI/UX',
    categories: ['UI/UX', 'Web App'],
    description:
      'Aplikasi web interaktif modern dengan antarmuka minimalis, navigasi responsif, dan micro-interaction halus berbasis komponen.',
    tech: ['Vue', 'Tailwind CSS'],
    image:
      'https://images.unsplash.com/photo-1559028012-481c04fa702d?auto=format&fit=crop&w=900&q=80',
    fallbackImage: 'https://placehold.co/900x560/1e293b/38bdf8?text=KUBI',
    demoUrl: 'https://kubi-demo.example.com',
    repoUrl: 'https://github.com/Bayu75/kubi',
  },
  {
    id: 'sipilsaku',
    title: 'SipilSaku',
    category: 'Web App',
    categories: ['Web App'],
    description:
      'Aplikasi web utilitas & perhitungan teknik sipil yang membantu estimasi kebutuhan material dan kalkulasi struktur dasar secara praktis.',
    tech: ['JavaScript', 'PHP', 'MySQL'],
    image:
      'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=900&q=80',
    fallbackImage: 'https://placehold.co/900x560/1e293b/38bdf8?text=SipilSaku',
    demoUrl: 'https://sipilsaku-demo.example.com',
    repoUrl: 'https://github.com/Bayu75/sipilsaku',
  },
]
