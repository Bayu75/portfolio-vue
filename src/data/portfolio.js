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
  heading: 'Turning Ideas Into Digital Solutions.',
  paragraphs: [
    'Saya merupakan mahasiswa Informatika yang memiliki ketertarikan besar dalam bidang Software Development, khususnya Full-Stack Web Development. Saya tertarik untuk membangun aplikasi web secara menyeluruh, mulai dari merancang antarmuka yang intuitif dan responsif hingga mengembangkan fungsionalitas backend serta pengelolaan database.',
    'Saya senantiasa mengembangkan kemampuan dalam mempelajari teknologi baru, menyelesaikan permasalahan, dan membangun solusi digital yang fungsional serta bermanfaat. Saya memiliki tujuan untuk terus berkembang menjadi seorang Full-Stack Developer yang mampu menciptakan aplikasi web secara efektif dan berkelanjutan.',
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
      '/portfolio/TaniLoka.png',
    fallbackImage: 'https://placehold.co/900x560/1e293b/38bdf8?text=TaniLoka',
    demoUrl: '',
    repoUrl: 'https://github.com/Bayu75/taniloka',
  },
  {
    id: 'siera',
    title: 'SIERA',
    category: 'Web App',
    categories: ['Web App'],
    description:
      'Sistem informasi manajemen berbasis web untuk pengelolaan data operasional, pelaporan terstruktur, dan pemantauan aktivitas tim.',
    tech: ['Laravel', 'MySQL', 'Tailwind CSS', 'DomPDF'],
    image:
      '/portfolio/SIERA.png',
    fallbackImage: 'https://placehold.co/900x560/1e293b/38bdf8?text=SIERA',
    demoUrl: '',
    repoUrl: 'https://github.com/Bayu75/Sistem-Informasi-E-Surat-Informatika',
  },
  {
    id: 'web-portfolio',
    title: 'Web Portfolio',
    category: 'Web App',
    categories: ['Web App'],
    description:
      'Website portofolio pribadi versi pertama untuk menampilkan profil, daftar keahlian, dan galeri proyek. Dibangun dengan arsitektur komponen React dan desain responsif menggunakan Tailwind CSS.',
    tech: ['React', 'Tailwind CSS'],
    image:
      '/portfolio/web-portfolio.png',
    fallbackImage: 'https://placehold.co/900x560/1e293b/38bdf8?text=SIERA',
    demoUrl: '',
    url: 'https://bayudwi.vercel.app/',
    repoUrl: 'https://github.com/Bayu75/Bayu',
  },
  {
    id: 'kubi',
    title: 'KUBI',
    category: 'UI/UX',
    categories: ['UI/UX', 'Web App'],
    description:
      'Aplikasi web interaktif modern dengan antarmuka minimalis, navigasi responsif, dan micro-interaction halus berbasis komponen.',
    tech: ['Laravel', 'Tailwind CSS', 'MySQL'],
    image:
      '/portfolio/KUBI.png',
    fallbackImage: 'https://placehold.co/900x560/1e293b/38bdf8?text=KUBI',
    demoUrl: '',
    repoUrl: 'https://github.com/Bayu75/Kursus-Hobi',
  },
  {
    id: 'sipilsaku',
    title: 'SipilSaku',
    category: 'Web App',
    categories: ['Web App'],
    description:
      'Aplikasi web utilitas & perhitungan teknik sipil yang membantu estimasi kebutuhan material dan kalkulasi struktur dasar secara praktis.',
    tech: ['JavaScript', 'Tailwind CSS', 'Laravel', 'MySQL'],
    image:
      '/portfolio/sipilsaku.png',
    fallbackImage: 'https://placehold.co/900x560/1e293b/38bdf8?text=SipilSaku',
    demoUrl: '',
    repoUrl: 'https://github.com/chandraputra06/sipilsaku',
  },
]
