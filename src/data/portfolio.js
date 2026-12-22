export const profile = {
  name: 'Kadek Bayu Dwi Pradnya',
  shortName: 'Bayu',
  logo: 'Bayu.',
  role: 'Full-Stack Web Developer',
  location: 'Bali, Indonesia',
  status: 'Available for Projects / Internship',
  bio: 'Mahasiswa Informatika & Full-Stack Web Developer yang fokus membangun aplikasi web interaktif, skalabel, dan berorientasi pada pengalaman pengguna.',
  avatarUrl:
    '/aku.webp',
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
  { id: 'certificates', label: 'Certificates', href: '#certificates' },
  { label: 'Contact', href: '#contact', id: 'contact' },
]

export const about = {
  badge: 'Tentang Saya',
  heading: 'Turning Ideas Into Digital Solutions.',
  paragraphs: [
    'Saya merupakan mahasiswa Informatika yang memiliki ketertarikan besar dalam bidang Software Development, khususnya Full-Stack Web Development. Saya tertarik untuk membangun aplikasi web secara menyeluruh, mulai dari merancang antarmuka yang intuitif dan responsif hingga mengembangkan fungsionalitas backend serta pengelolaan database.',
    'Saya senantiasa mengembangkan kemampuan dalam mempelajari teknologi baru, menyelesaikan permasalahan, dan membangun solusi digital yang fungsional serta bermanfaat. Saya memiliki tujuan untuk terus berkembang menjadi seorang Full-Stack Developer yang mampu menciptakan aplikasi web secara efektif dan berkelanjutan.',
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
  { name: 'Python', category: 'Language', key: 'python' },
]

export const projectCategories = ['All', 'Web App', "Machine Learning"]

export const projects = [
  {
    id: "moviematch",
  title: "MovieMatch",
  description:
    "Aplikasi web rekomendasi film berbasis Content-Based Filtering menggunakan TF-IDF dan Cosine Similarity untuk mencari kemiripan film berdasarkan sinopsis, kata kunci, genre, dan pemeran. Dilengkapi fitur eksplorasi katalog, pencarian film serupa lengkap dengan indikator tingkat kemiripan, sistem autentikasi pengguna, mode terang/gelap, serta pengujian unit dan dukungan deployment Docker.",
  image: "/portfolio/MovieMatch.webp",
  fallbackImage: "https://placehold.co/900x560/1e293b/38bdf8?text=MovieMatch",
  categories: ["Machine Learning", "Web App"],
  tech: ["Python", "Flask", "Scikit-Learn", "TF-IDF", "SQLAlchemy", "Tailwind CSS", "Docker",],
  demoUrl: "",
  repoUrl: "https://github.com/Bayu75/rekomendasi-film",
  },
  {
    id: 'taniloka',
    title: 'TaniLoka',
    category: 'Web App',
    categories: ['Web App'],
    description:
      'Marketplace pertanian B2B penghubung petani lokal dan bisnis kuliner untuk mempermudah distribusi hasil panen segar secara transparan.',
    tech: ['Laravel', 'MySQL', 'Tailwind CSS'],
    image:
      '/portfolio/TaniLoka.webp',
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
      'Sistem informasi pengajuan surat akademik berbasis web untuk Program Studi Informatika dengan alur verifikasi bertingkat (Mahasiswa, Admin TU, Kaprodi), pelacakan status, notifikasi, serta laporan dalam format PDF.',
    tech: ['Laravel', 'MySQL', 'Tailwind CSS', 'DomPDF'],
    image:
      '/portfolio/SIERA.webp',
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
      '/portfolio/web-portfolio.webp',
    fallbackImage: 'https://placehold.co/900x560/1e293b/38bdf8?text=Web-Portfolio',
    demoUrl: '',
    url: 'https://bayudwi.vercel.app/',
    repoUrl: 'https://github.com/Bayu75/Bayu',
  },
  {
    id: 'kubi',
    title: 'KUBI',
    category: 'Web App',
    categories: ['Web App'],
    description:
      'Platform kursus hobi berbasis web untuk menjelajahi dan mendaftar kursus, melakukan pembayaran dengan verifikasi admin, mengakses materi, memberi ulasan, serta mengunduh sertifikat PDF.',
    tech: ['Laravel', 'Tailwind CSS', 'MySQL'],
    image:
      '/portfolio/KUBI.webp',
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
      'Platform e-learning dan toko e-book untuk Teknik Sipil dengan katalog kursus video, checkout via WhatsApp, dan panel admin. Berkontribusi dalam slicing halaman Kursus, Tentang Kami, dan FAQ.',
    tech: ['JavaScript', 'Tailwind CSS', 'Laravel', 'MySQL'],
    image:
      '/portfolio/sipilsaku.webp',
    fallbackImage: 'https://placehold.co/900x560/1e293b/38bdf8?text=SipilSaku',
    demoUrl: '',
    url: 'https://sipilsaku.site/',
    repoUrl: 'https://github.com/chandraputra06/sipilsaku',
  },
]

export const certificates = [
  {
    id: 1,
    title: 'Belajar Dasar AI',
    issuer: 'Dicoding Indonesia',
    date: '2025',
    credentialId: 'RVZKG7WEQXD5',
    credentialUrl: 'https://www.dicoding.com/certificates/RVZKG7WEQXD5',
    image: '/sertifikat/belajar-dasar-ai.webp',
  },
  {
    id: 2,
    title: 'Belajar Dasar Pemograman Web',
    issuer: 'Dicoding Indonesia',
    date: '2026',
    credentialId: 'ERZRL25Y2ZYV',
    credentialUrl: 'https://www.dicoding.com/certificates/ERZRL25Y2ZYV',
    image: '/sertifikat/belajar-dasar-pemrograman-web.webp',
  },
]
