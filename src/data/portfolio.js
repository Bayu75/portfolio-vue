export const profile = {
  name: 'Kadek Bayu Dwi Pradnya',
  shortName: 'Bayu',
  logo: 'Bayu.',
  role: 'Full-Stack Web Developer',
  location: 'Bali, Indonesia',
  bio: {
    id: 'Mahasiswa Informatika & Full-Stack Web Developer yang fokus membangun aplikasi web interaktif, skalabel, dan berorientasi pada pengalaman pengguna.',
    en: 'Informatics Student & Full-Stack Web Developer focused on building interactive, scalable, and user-centered web applications.',
  },
  avatarUrl: '/aku.webp',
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
}

export const navLinks = [
  { label: 'About', href: '#about', id: 'about' },
  { label: 'Skills', href: '#skills', id: 'skills' },
  { label: 'Projects', href: '#projects', id: 'projects' },
  { id: 'certificates', label: 'Certificates', href: '#certificates' },
  { id: 'gallery', label: 'Gallery', href: '#gallery' },
  { label: 'Contact', href: '#contact', id: 'contact' },
]

export const about = {
  badge: {
    id: 'Tentang Saya',
    en: 'About Me',
  },
  heading: {
    id: 'Mengubah Ide Menjadi Solusi Digital.',
    en: 'Turning Ideas Into Digital Solutions.',
  },
  paragraphs: {
    id: [
      'Saya merupakan mahasiswa Informatika yang memiliki ketertarikan besar dalam bidang Software Development, khususnya Full-Stack Web Development. Saya tertarik untuk membangun aplikasi web secara menyeluruh, mulai dari merancang antarmuka yang intuitif dan responsif hingga mengembangkan fungsionalitas backend serta pengelolaan database.',
      'Saya senantiasa mengembangkan kemampuan dalam mempelajari teknologi baru, menyelesaikan permasalahan, dan membangun solusi digital yang fungsional serta bermanfaat. Saya memiliki tujuan untuk terus berkembang menjadi seorang Full-Stack Developer yang mampu menciptakan aplikasi web secara efektif dan berkelanjutan.',
    ],
    en: [
      'I am an Informatics undergraduate with a strong passion for Software Development, particularly Full-Stack Web Development. I enjoy building end-to-end web applications, from designing intuitive and responsive user interfaces to developing backend logic and managing databases.',
      'I continuously sharpen my skills by learning new technologies, solving problems, and creating functional, impactful digital solutions. My goal is to keep growing as a Full-Stack Developer capable of delivering effective and sustainable web applications.',
    ],
  },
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

export const projectCategories = ['All', 'Web App', 'Machine Learning']

export const projects = [
  {
    id: 'moviematch',
    title: 'MovieMatch',
    role: {
      id: 'Machine Learning & Recommender System Engineer',
      en: 'Machine Learning & Recommender System Engineer',
    },
    isTeam: true,
    categories: ['Machine Learning', 'Web App'],
    description: {
      id: 'Aplikasi web rekomendasi film berbasis Content-Based Filtering menggunakan TF-IDF dan Cosine Similarity untuk mencari kemiripan film berdasarkan sinopsis, kata kunci, genre, dan pemeran. Dilengkapi fitur eksplorasi katalog, pencarian film serupa lengkap dengan indikator tingkat kemiripan, sistem autentikasi pengguna, mode terang/gelap, serta pengujian unit dan dukungan deployment Docker.',
      en: 'A Content-Based Filtering movie recommendation web app using TF-IDF and Cosine Similarity to find similar movies based on synopsis, keywords, genres, and cast. Features catalog exploration, similar-movie search with similarity score indicators, user authentication, light/dark mode, unit testing, and Docker deployment support.',
    },
    image: '/portfolio/MovieMatch.webp',
    fallbackImage: 'https://placehold.co/900x560/1e293b/38bdf8?text=MovieMatch',
    tech: [
      'Python',
      'Flask',
      'Scikit-Learn',
      'TF-IDF',
      'SQLAlchemy',
      'Tailwind CSS',
      'Docker',
    ],
    demoUrl: '',
    repoUrl: 'https://github.com/Bayu75/rekomendasi-film',
  },
  {
    id: 'taniloka',
    title: 'TaniLoka',
    role: {
      id: 'Project Lead & Full-Stack Developer (Auth & Admin)',
      en: 'Project Lead & Full-Stack Developer (Auth & Admin)',
    },
    isTeam: true,
    category: 'Web App',
    categories: ['Web App'],
    description: {
      id: 'Marketplace pertanian B2B penghubung petani lokal dan bisnis kuliner untuk mempermudah distribusi hasil panen segar secara transparan.',
      en: 'A B2B agricultural marketplace connecting local farmers with culinary businesses to streamline the transparent distribution of fresh produce.',
    },
    tech: ['Laravel', 'MySQL', 'Tailwind CSS'],
    image: '/portfolio/TaniLoka.webp',
    fallbackImage: 'https://placehold.co/900x560/1e293b/38bdf8?text=TaniLoka',
    demoUrl: '',
    repoUrl: 'https://github.com/Bayu75/taniloka',
  },
  {
    id: 'siera',
    title: 'SIERA',
    role: {
      id: 'Full-Stack Developer (Modul Kaprodi)',
      en: 'Full-Stack Developer (Head of Study Program Module)',
    },
    isTeam: true,
    category: 'Web App',
    categories: ['Web App'],
    description: {
      id: 'Sistem informasi pengajuan surat akademik berbasis web untuk Program Studi Informatika dengan alur verifikasi bertingkat (Mahasiswa, Admin TU, Kaprodi), pelacakan status, notifikasi, serta laporan dalam format PDF.',
      en: 'A web-based academic correspondence submission system for the Informatics Study Program featuring multi-tier verification workflows (Students, Administrative Staff, Head of Study Program), status tracking, notifications, and PDF report generation.',
    },
    tech: ['Laravel', 'MySQL', 'Tailwind CSS', 'DomPDF'],
    image: '/portfolio/SIERA.webp',
    fallbackImage: 'https://placehold.co/900x560/1e293b/38bdf8?text=SIERA',
    demoUrl: '',
    repoUrl: 'https://github.com/Bayu75/Sistem-Informasi-E-Surat-Informatika',
  },
  {
    id: 'web-portfolio',
    title: 'Web Portfolio',
    role: {
      id: 'Solo Frontend Developer & UI/UX Designer',
      en: 'Solo Frontend Developer & UI/UX Designer',
    },
    isTeam: false,
    category: 'Web App',
    categories: ['Web App'],
    description: {
      id: 'Website portofolio pribadi versi pertama untuk menampilkan profil, daftar keahlian, dan galeri proyek. Dibangun dengan arsitektur komponen React dan desain responsif menggunakan Tailwind CSS.',
      en: 'First version of my personal portfolio website showcasing my profile, technical skills, and project gallery. Built with React component architecture and a responsive design using Tailwind CSS.',
    },
    tech: ['React', 'Tailwind CSS'],
    image: '/portfolio/web-portfolio.webp',
    fallbackImage:
      'https://placehold.co/900x560/1e293b/38bdf8?text=Web-Portfolio',
    demoUrl: '',
    url: 'https://bayudwi.vercel.app/',
    repoUrl: 'https://github.com/Bayu75/Bayu',
  },
  {
    id: 'kubi',
    title: 'KUBI',
    role: {
      id: 'Full-Stack Web Developer',
      en: 'Full-Stack Web Developer',
    },
    isTeam: true,
    category: 'Web App',
    categories: ['Web App'],
    description: {
      id: 'Platform kursus hobi berbasis web untuk menjelajahi dan mendaftar kursus, melakukan pembayaran dengan verifikasi admin, mengakses materi, memberi ulasan, serta mengunduh sertifikat PDF.',
      en: 'A web-based hobby course platform for browsing and enrolling in classes, processing payments with admin verification, accessing learning materials, leaving reviews, and downloading PDF certificates.',
    },
    tech: ['Laravel', 'Tailwind CSS', 'MySQL'],
    image: '/portfolio/KUBI.webp',
    fallbackImage: 'https://placehold.co/900x560/1e293b/38bdf8?text=KUBI',
    demoUrl: '',
    repoUrl: 'https://github.com/Bayu75/Kursus-Hobi',
  },
  {
    id: 'sipilsaku',
    title: 'SipilSaku',
    role: {
      id: 'Frontend Developer & UI/UX Designer',
      en: 'Frontend Developer & UI/UX Designer',
    },
    isTeam: true,
    category: 'Web App',
    categories: ['Web App'],
    description: {
      id: 'Platform e-learning dan toko e-book untuk Teknik Sipil dengan katalog kursus video, checkout via WhatsApp, dan panel admin. Berkontribusi dalam slicing halaman Kursus, Tentang Kami, dan FAQ.',
      en: 'An e-learning platform and e-book store for Civil Engineering featuring video course catalogs, WhatsApp checkout, and an admin panel. Contributed to slicing the Courses, About Us, and FAQ pages.',
    },
    tech: ['JavaScript', 'Tailwind CSS', 'Laravel', 'MySQL'],
    image: '/portfolio/sipilsaku.webp',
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
    title: 'Belajar Dasar Pemrograman Web',
    issuer: 'Dicoding Indonesia',
    date: '2026',
    credentialId: 'ERZRL25Y2ZYV',
    credentialUrl: 'https://www.dicoding.com/certificates/ERZRL25Y2ZYV',
    image: '/sertifikat/belajar-dasar-pemrograman-web.webp',
  },
]

export const gallery = [
  {
    id: 'sic-impact-2026',
    category: { id: 'SIC IMPACT', en: 'SIC IMPACT' },
    year: '2026',
    title: {
      id: 'Kegiatan SIC IMPACT 2026',
      en: 'SIC IMPACT 2026 Activity',
    },
    location: 'Petang, Badung, Bali',
    image: '/gallery/SIC-IMPACT-2026.webp',
    caption: {
      id: 'Dokumentasi ketika melaksanakan kegiatan SIC IMPACT 2026.',
      en: 'Documentation while carrying out the SIC IMPACT 2026 activity.',
    },
  },
  {
    id: 'sic-2026',
    category: { id: 'SIC', en: 'SIC' },
    year: '2026',
    title: {
      id: 'Fungsionaris SIC 2026',
      en: 'SIC 2026 Committee Documentation',
    },
    location: 'Universitas Udayana',
    image: '/gallery/SIC.webp',
    caption: {
      id: 'Sesi dokumentasi seluruh anggota fungsionaris SIC 2026 pada akhir periode.',
      en: 'Group documentation session with all SIC 2026 committee members at the end of the term.',
    },
  },
]