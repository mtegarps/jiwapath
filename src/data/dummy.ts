// ─── TYPES ───────────────────────────────────────────────────────────────────

export type ContentType = 'video' | 'audio' | 'article'
export type Tier = 'free' | 'basic' | 'premium'
export type Category = 'meditasi' | 'inner-child' | 'shadow-work' | 'breathwork' | 'spiritual' | 'emosional' | 'manifestasi' | 'mindfulness'

export interface Content {
  id: string
  title: string
  description: string
  longDescription: string
  category: Category
  categoryLabel: string
  type: ContentType
  duration: string
  durationSec: number
  tier: Tier
  emoji: string
  instructor: string
  instructorTitle: string
  instructorAvatar: string
  tags: string[]
  rating: number
  totalRatings: number
  views: number
  createdAt: string
  featured: boolean
  courseId?: string
  episodeNumber?: number
}

export interface Course {
  id: string
  title: string
  description: string
  longDescription: string
  category: Category
  categoryLabel: string
  emoji: string
  instructor: string
  instructorTitle: string
  instructorBio: string
  instructorAvatar: string
  tier: Tier
  totalEpisodes: number
  totalDuration: string
  rating: number
  totalRatings: number
  enrolled: number
  tags: string[]
  createdAt: string
  featured: boolean
  episodes: CourseEpisode[]
}

export interface CourseEpisode {
  id: string
  episodeNumber: number
  title: string
  description: string
  duration: string
  durationSec: number
  type: ContentType
  tier: Tier
  emoji: string
}

export interface Testimonial {
  id: string
  name: string
  location: string
  memberSince: string
  avatar: string
  text: string
  rating: number
  program: string
}

export interface Plan {
  id: string
  name: string
  price: number
  priceLabel: string
  period: string
  description: string
  featured: boolean
  features: { text: string; included: boolean }[]
  cta: string
  trialDays?: number
}

// ─── CONTENT DATA ─────────────────────────────────────────────────────────────

export const allContent: Content[] = [
  {
    id: 'c001',
    title: 'Malam Tanpa Cemas',
    description: 'Teknik melepaskan pikiran berlebih sebelum tidur',
    longDescription: 'Sesi guided meditation 28 menit yang dirancang khusus untuk menghentikan anxiety loop di malam hari. Kamu akan diajak mengenali pola pikir yang muncul sebelum tidur, lalu perlahan melepaskannya dengan teknik body scan dan visualisasi.',
    category: 'meditasi',
    categoryLabel: 'Meditasi',
    type: 'audio',
    duration: '28 min',
    durationSec: 1680,
    tier: 'free',
    emoji: '🌙',
    instructor: 'Rina Sari Dewi',
    instructorTitle: 'Trauma Healing Coach',
    instructorAvatar: '🌸',
    tags: ['tidur', 'anxietas', 'relaksasi', 'malam'],
    rating: 4.9,
    totalRatings: 2341,
    views: 18420,
    createdAt: '2024-01-15',
    featured: true,
  },
  {
    id: 'c002',
    title: 'Berdamai Dengan Luka Lama',
    description: 'Proses penerimaan masa lalu dengan hati yang lapang',
    longDescription: 'Video guided session untuk membantu kamu memproses luka emosional yang selama ini belum terselesaikan. Menggunakan pendekatan somatic dan narrative therapy yang adaptif.',
    category: 'emosional',
    categoryLabel: 'Emosional',
    type: 'video',
    duration: '45 min',
    durationSec: 2700,
    tier: 'premium',
    emoji: '🌊',
    instructor: 'Bima Sakti',
    instructorTitle: 'Psikolog Transpersonal',
    instructorAvatar: '🌿',
    tags: ['healing', 'penerimaan', 'luka batin', 'forgiveness'],
    rating: 4.8,
    totalRatings: 1876,
    views: 14230,
    createdAt: '2024-02-10',
    featured: true,
  },
  {
    id: 'c003',
    title: 'Surat Untuk Inner Child-mu',
    description: 'Healing letter writing yang menyentuh lapisan terdalam',
    longDescription: 'Workshop writing therapy di mana kamu akan menulis surat kepada diri kecilmu. Proses ini membantu menyembuhkan luka dari masa kecil yang masih mempengaruhi perilaku dan pola hubunganmu saat ini.',
    category: 'inner-child',
    categoryLabel: 'Inner Child',
    type: 'video',
    duration: '52 min',
    durationSec: 3120,
    tier: 'premium',
    emoji: '🌱',
    instructor: 'Rina Sari Dewi',
    instructorTitle: 'Trauma Healing Coach',
    instructorAvatar: '🌸',
    tags: ['inner child', 'writing', 'healing', 'masa kecil'],
    rating: 4.9,
    totalRatings: 3201,
    views: 22100,
    createdAt: '2024-01-28',
    featured: false,
  },
  {
    id: 'c004',
    title: 'Pagi Yang Hadir',
    description: 'Rutinitas pagi untuk kesadaran dan kedamaian penuh',
    longDescription: 'Mulai harimu dengan 15 menit mindfulness pagi: dari bangun sadar, napas intentional, hingga menetapkan niat positif untuk hari ini.',
    category: 'mindfulness',
    categoryLabel: 'Mindfulness',
    type: 'audio',
    duration: '15 min',
    durationSec: 900,
    tier: 'free',
    emoji: '☀️',
    instructor: 'Sekar Ayu',
    instructorTitle: 'Mindfulness Educator',
    instructorAvatar: '🌺',
    tags: ['pagi', 'rutinitas', 'mindfulness', 'grounding'],
    rating: 4.7,
    totalRatings: 4102,
    views: 31500,
    createdAt: '2024-03-01',
    featured: false,
  },
  {
    id: 'c005',
    title: 'Kenali Sisi Gelapmu',
    description: 'Integrasi shadow self ala Carl Jung untuk kebebasan sejati',
    longDescription: 'Eksplorasi mendalam tentang Shadow Work — bagian dari diri yang selama ini kita sembunyikan atau ingkari. Dengan memahami dan mengintegrasikan shadow, kita membuka pintu menuju kebebasan dan keutuhan sejati.',
    category: 'shadow-work',
    categoryLabel: 'Shadow Work',
    type: 'video',
    duration: '67 min',
    durationSec: 4020,
    tier: 'premium',
    emoji: '🔥',
    instructor: 'Bima Sakti',
    instructorTitle: 'Psikolog Transpersonal',
    instructorAvatar: '🌿',
    tags: ['shadow work', 'jung', 'psikologi', 'kesadaran diri'],
    rating: 4.8,
    totalRatings: 1654,
    views: 11200,
    createdAt: '2024-02-20',
    featured: false,
  },
  {
    id: 'c006',
    title: 'Bahasa Alam Semesta',
    description: 'Sinkronisasi pikiran, perasaan, dan realita',
    longDescription: 'Pelajari cara kerja manifestasi bukan sebagai sihir, tapi sebagai sains kesadaran. Kita akan membahas reticular activating system, neuroplastisitas, dan bagaimana pikiran membentuk persepsi kita tentang dunia.',
    category: 'manifestasi',
    categoryLabel: 'Manifestasi',
    type: 'video',
    duration: '39 min',
    durationSec: 2340,
    tier: 'basic',
    emoji: '💫',
    instructor: 'Sekar Ayu',
    instructorTitle: 'Mindfulness Educator',
    instructorAvatar: '🌺',
    tags: ['manifestasi', 'law of attraction', 'neuroplastisitas'],
    rating: 4.6,
    totalRatings: 2890,
    views: 19800,
    createdAt: '2024-03-15',
    featured: false,
  },
  {
    id: 'c007',
    title: 'Teratai Di Kolam Jiwa',
    description: 'Meditasi vipassana adaptasi kontemporer',
    longDescription: 'Meditasi mendalam yang mengadaptasi teknik vipassana tradisional ke dalam konteks kehidupan modern. Cocok untuk pemula maupun yang sudah berpengalaman.',
    category: 'meditasi',
    categoryLabel: 'Meditasi',
    type: 'audio',
    duration: '33 min',
    durationSec: 1980,
    tier: 'free',
    emoji: '🪷',
    instructor: 'Rina Sari Dewi',
    instructorTitle: 'Trauma Healing Coach',
    instructorAvatar: '🌸',
    tags: ['vipassana', 'meditasi', 'konsentrasi', 'insight'],
    rating: 4.9,
    totalRatings: 3456,
    views: 27800,
    createdAt: '2024-01-05',
    featured: true,
  },
  {
    id: 'c008',
    title: 'Delta Wave Sleep',
    description: 'Binaural beats 432Hz untuk tidur yang dalam dan restoratif',
    longDescription: 'Audio healing menggunakan gelombang delta binaural beats yang terbukti secara ilmiah membantu otak masuk ke kondisi tidur dalam lebih cepat.',
    category: 'meditasi',
    categoryLabel: 'Meditasi',
    type: 'audio',
    duration: '60 min',
    durationSec: 3600,
    tier: 'free',
    emoji: '🎵',
    instructor: 'Studio JiwaPath',
    instructorTitle: 'Sound Healing',
    instructorAvatar: '🎶',
    tags: ['binaural', 'tidur', 'delta wave', 'sound healing'],
    rating: 4.8,
    totalRatings: 5102,
    views: 44300,
    createdAt: '2023-12-01',
    featured: false,
  },
  {
    id: 'c009',
    title: 'Nafas Penyembuh',
    description: 'Teknik 4-7-8 breathing untuk sistem saraf yang lebih tenang',
    longDescription: 'Panduan breathwork lengkap menggunakan teknik 4-7-8 yang dikembangkan oleh Dr. Andrew Weil. Sangat efektif untuk mengatasi serangan panik dan anxiety akut.',
    category: 'breathwork',
    categoryLabel: 'Breathwork',
    type: 'audio',
    duration: '22 min',
    durationSec: 1320,
    tier: 'free',
    emoji: '🧘',
    instructor: 'Bima Sakti',
    instructorTitle: 'Psikolog Transpersonal',
    instructorAvatar: '🌿',
    tags: ['breathwork', 'anxiety', '4-7-8', 'sistem saraf'],
    rating: 4.9,
    totalRatings: 6234,
    views: 52100,
    createdAt: '2023-11-15',
    featured: true,
  },
  {
    id: 'c010',
    title: 'Hutan Tenang',
    description: 'Nature soundscape untuk grounding dan ketenangan batin',
    longDescription: 'Rekaman alam hutan tropis Indonesia yang dikombinasikan dengan frekuensi theta untuk efek grounding yang optimal.',
    category: 'meditasi',
    categoryLabel: 'Meditasi',
    type: 'audio',
    duration: '45 min',
    durationSec: 2700,
    tier: 'free',
    emoji: '🌿',
    instructor: 'Studio JiwaPath',
    instructorTitle: 'Sound Healing',
    instructorAvatar: '🎶',
    tags: ['nature', 'grounding', 'forest', 'theta'],
    rating: 4.7,
    totalRatings: 3201,
    views: 28900,
    createdAt: '2024-01-20',
    featured: false,
  },
  {
    id: 'c011',
    title: 'Aku Cukup, Aku Layak',
    description: 'Morning affirmation berbasis self-compassion',
    longDescription: 'Sesi affirmasi pagi yang dirancang berdasarkan penelitian Kristin Neff tentang self-compassion. Bukan sekadar kata-kata positif, tapi pernyataan yang mengaktifkan sistem caregiving otak.',
    category: 'emosional',
    categoryLabel: 'Emosional',
    type: 'audio',
    duration: '12 min',
    durationSec: 720,
    tier: 'basic',
    emoji: '💎',
    instructor: 'Sekar Ayu',
    instructorTitle: 'Mindfulness Educator',
    instructorAvatar: '🌺',
    tags: ['affirmasi', 'self-compassion', 'self-worth', 'pagi'],
    rating: 4.8,
    totalRatings: 4567,
    views: 38200,
    createdAt: '2024-02-01',
    featured: false,
  },
  {
    id: 'c012',
    title: 'Antara Tidur dan Jaga',
    description: 'Yoga Nidra: protokol NSDR untuk pemulihan mendalam',
    longDescription: 'Non-Sleep Deep Rest (NSDR) adalah protokol ilmiah yang divalidasi oleh Stanford Neuroscience Lab. Dalam 50 menit, kamu mendapatkan manfaat setara 4 jam tidur berkualitas.',
    category: 'meditasi',
    categoryLabel: 'Meditasi',
    type: 'audio',
    duration: '50 min',
    durationSec: 3000,
    tier: 'premium',
    emoji: '🌒',
    instructor: 'Rina Sari Dewi',
    instructorTitle: 'Trauma Healing Coach',
    instructorAvatar: '🌸',
    tags: ['yoga nidra', 'NSDR', 'pemulihan', 'deep rest'],
    rating: 4.9,
    totalRatings: 2134,
    views: 16800,
    createdAt: '2024-03-10',
    featured: false,
  },
]

// ─── COURSES DATA ─────────────────────────────────────────────────────────────

export const allCourses: Course[] = [
  {
    id: 'course001',
    title: 'Perjalanan 30 Hari Inner Peace',
    description: 'Program terstruktur melepaskan kecemasan dan membangun kedamaian batin',
    longDescription: 'Program transformasi selama 30 hari yang dirancang secara sistematis untuk membawamu dari kondisi stres dan cemas menuju ketenangan batin yang stabil. Setiap hari kamu akan mendapatkan satu sesi (video atau audio) plus jurnal refleksi yang memandu prosesmu.',
    category: 'emosional',
    categoryLabel: 'Emosional',
    emoji: '🌸',
    instructor: 'Rina Sari Dewi',
    instructorTitle: 'Trauma Healing Coach · Psikolog Transpersonal',
    instructorBio: 'Rina adalah praktisi healing berpengalaman 12 tahun yang menggabungkan pendekatan psikologi modern dengan kearifan spiritual Timur. Ia telah membantu lebih dari 5.000 klien menemukan kedamaian batin mereka.',
    instructorAvatar: '🌸',
    tier: 'premium',
    totalEpisodes: 30,
    totalDuration: '18 jam',
    rating: 4.9,
    totalRatings: 3201,
    enrolled: 12450,
    tags: ['inner peace', '30 hari', 'anxiety', 'transformasi', 'mindfulness'],
    createdAt: '2024-01-01',
    featured: true,
    episodes: [
      { id: 'e001', episodeNumber: 1, title: 'Kenali Dirimu Saat Ini', description: 'Assessment kondisi emosional dan niat perjalanan', duration: '24 min', durationSec: 1440, type: 'video', tier: 'free', emoji: '🔍' },
      { id: 'e002', episodeNumber: 2, title: 'Meditasi Akar — Grounding', description: 'Teknik dasar koneksi dengan tubuh dan bumi', duration: '18 min', durationSec: 1080, type: 'audio', tier: 'free', emoji: '🌱' },
      { id: 'e003', episodeNumber: 3, title: 'Memahami Pola Pikir Lama', description: 'Identifikasi belief system yang membatasimu', duration: '31 min', durationSec: 1860, type: 'video', tier: 'premium', emoji: '🧩' },
      { id: 'e004', episodeNumber: 4, title: 'Breathwork: Lepaskan Beban', description: 'Teknik napas untuk melepaskan ketegangan tubuh', duration: '22 min', durationSec: 1320, type: 'audio', tier: 'premium', emoji: '💨' },
      { id: 'e005', episodeNumber: 5, title: 'Surat Untuk Inner Child', description: 'Writing therapy untuk menyembuhkan luka masa kecil', duration: '45 min', durationSec: 2700, type: 'video', tier: 'premium', emoji: '📝' },
      { id: 'e006', episodeNumber: 6, title: 'Body Scan Meditation', description: 'Meditasi kesadaran tubuh mendalam', duration: '35 min', durationSec: 2100, type: 'audio', tier: 'premium', emoji: '✨' },
      { id: 'e007', episodeNumber: 7, title: 'Mengelola Emosi Sulit', description: 'Teknik RAIN untuk menghadapi emosi berat', duration: '40 min', durationSec: 2400, type: 'video', tier: 'premium', emoji: '🌊' },
      { id: 'e008', episodeNumber: 8, title: 'Review Minggu Pertama', description: 'Refleksi dan integrasi 7 hari pertama', duration: '20 min', durationSec: 1200, type: 'video', tier: 'premium', emoji: '🪞' },
    ],
  },
  {
    id: 'course002',
    title: 'Dasar-Dasar Shadow Work',
    description: 'Mengenal, menerima, dan mengintegrasikan sisi diri yang tersembunyi',
    longDescription: 'Kursus komprehensif yang memandumu melalui proses Shadow Work — metodologi yang dikembangkan Carl Jung untuk mengintegrasikan aspek-aspek diri yang kita tolak atau sembunyikan. Proses ini adalah kunci menuju kebebasan dan keutuhan jiwa yang sesungguhnya.',
    category: 'shadow-work',
    categoryLabel: 'Shadow Work',
    emoji: '🌑',
    instructor: 'Bima Sakti',
    instructorTitle: 'Psikolog Transpersonal · Jungian Analyst',
    instructorBio: 'Bima adalah psikolog dengan spesialisasi psikologi transpersonal dan analisis Jungian. Lulus dari Universitas Indonesia dan melanjutkan studi di Zurich Jung Institute, Swiss.',
    instructorAvatar: '🌿',
    tier: 'premium',
    totalEpisodes: 12,
    totalDuration: '9 jam',
    rating: 4.8,
    totalRatings: 1876,
    enrolled: 6780,
    tags: ['shadow work', 'jung', 'psikologi', 'integrasi', 'unconscious'],
    createdAt: '2024-02-01',
    featured: true,
    episodes: [
      { id: 'e101', episodeNumber: 1, title: 'Apa Itu Shadow?', description: 'Pengantar konsep shadow menurut Carl Jung', duration: '28 min', durationSec: 1680, type: 'video', tier: 'free', emoji: '🌑' },
      { id: 'e102', episodeNumber: 2, title: 'Tanda-Tanda Shadow Aktif', description: 'Mengenali ketika shadow mengendalikan hidupmu', duration: '35 min', durationSec: 2100, type: 'video', tier: 'free', emoji: '⚡' },
      { id: 'e103', episodeNumber: 3, title: 'Proyeksi: Cermin Dirimu', description: 'Bagaimana kita memproyeksikan shadow ke orang lain', duration: '42 min', durationSec: 2520, type: 'video', tier: 'premium', emoji: '🪞' },
      { id: 'e104', episodeNumber: 4, title: 'Dialog Dengan Shadow', description: 'Teknik active imagination ala Jung', duration: '55 min', durationSec: 3300, type: 'video', tier: 'premium', emoji: '💬' },
      { id: 'e105', episodeNumber: 5, title: 'Meditasi Shadow Integration', description: 'Guided meditation untuk menerima shadow-mu', duration: '40 min', durationSec: 2400, type: 'audio', tier: 'premium', emoji: '🌓' },
      { id: 'e106', episodeNumber: 6, title: 'Kemarahan Yang Tersembunyi', description: 'Bekerja dengan shadow kemarahan dan agresi', duration: '38 min', durationSec: 2280, type: 'video', tier: 'premium', emoji: '🔥' },
    ],
  },
  {
    id: 'course003',
    title: 'Mindfulness untuk Pemula',
    description: 'Fondasi kesadaran penuh dalam kehidupan sehari-hari',
    longDescription: 'Program 8 minggu berdasarkan MBSR (Mindfulness-Based Stress Reduction) yang dikembangkan Jon Kabat-Zinn di MIT. Diadaptasi ke dalam bahasa dan konteks Indonesia yang lebih mudah dipahami.',
    category: 'mindfulness',
    categoryLabel: 'Mindfulness',
    emoji: '🧘',
    instructor: 'Sekar Ayu',
    instructorTitle: 'Mindfulness Educator · MBSR Certified',
    instructorBio: 'Sekar adalah certified mindfulness educator dengan training langsung di Center for Mindfulness, University of Massachusetts Medical School. Telah mengajarkan mindfulness kepada lebih dari 3.000 orang.',
    instructorAvatar: '🌺',
    tier: 'basic',
    totalEpisodes: 16,
    totalDuration: '12 jam',
    rating: 4.7,
    totalRatings: 4102,
    enrolled: 18920,
    tags: ['mindfulness', 'MBSR', 'pemula', 'kesadaran', 'meditasi'],
    createdAt: '2023-12-01',
    featured: false,
    episodes: [
      { id: 'e201', episodeNumber: 1, title: 'Apa Itu Mindfulness?', description: 'Pengantar dan mitos yang perlu diluruskan', duration: '20 min', durationSec: 1200, type: 'video', tier: 'free', emoji: '🌱' },
      { id: 'e202', episodeNumber: 2, title: 'Napas Sebagai Jangkar', description: 'Meditasi napas dasar 10 menit', duration: '15 min', durationSec: 900, type: 'audio', tier: 'free', emoji: '🌬️' },
      { id: 'e203', episodeNumber: 3, title: 'Makan dengan Sadar', description: 'Eating meditation — mengalami makan sepenuhnya', duration: '25 min', durationSec: 1500, type: 'video', tier: 'basic', emoji: '🍵' },
      { id: 'e204', episodeNumber: 4, title: 'Berjalan dengan Penuh Perhatian', description: 'Walking meditation untuk kehidupan aktif', duration: '18 min', durationSec: 1080, type: 'audio', tier: 'basic', emoji: '🚶' },
    ],
  },
]

// ─── TESTIMONIALS ─────────────────────────────────────────────────────────────

export const testimonials: Testimonial[] = [
  {
    id: 't001',
    name: 'Dian Pertiwi',
    location: 'Jakarta',
    memberSince: '8 bulan',
    avatar: '🌿',
    text: 'Saya tidak pernah menyangka kalau 30 menit sehari bisa mengubah cara saya memandang diri sendiri. Inner child healing di sini benar-benar mengubah hidup saya.',
    rating: 5,
    program: '30 Hari Inner Peace',
  },
  {
    id: 't002',
    name: 'Rizky Aditya',
    location: 'Bandung',
    memberSince: '4 bulan',
    avatar: '🌊',
    text: 'Sebagai orang yang skeptis soal spiritual, konten di sini sangat membumi dan berbasis psikologi. Tidak lebay, tapi benar-benar menyentuh sesuatu yang dalam.',
    rating: 5,
    program: 'Shadow Work Dasar',
  },
  {
    id: 't003',
    name: 'Sari Handayani',
    location: 'Surabaya',
    memberSince: '1 tahun',
    avatar: '🔥',
    text: 'Program 30 hari inner peace adalah investasi terbaik yang pernah saya buat untuk diri sendiri. Kualitas kontennya jauh melebihi ekspektasi saya.',
    rating: 5,
    program: '30 Hari Inner Peace',
  },
  {
    id: 't004',
    name: 'Ahmad Fauzi',
    location: 'Yogyakarta',
    memberSince: '6 bulan',
    avatar: '🌙',
    text: 'Breathwork yang diajarkan di sini benar-benar mengubah cara saya mengelola stres. Sekarang saya punya alat yang bisa saya gunakan kapanpun saya butuhkan.',
    rating: 5,
    program: 'Mindfulness untuk Pemula',
  },
  {
    id: 't005',
    name: 'Mega Wulandari',
    location: 'Medan',
    memberSince: '3 bulan',
    avatar: '💫',
    text: 'Instruktur di sini sangat kompeten dan kontennya terasa personal. Bukan ceramah biasa — ini benar-benar sebuah perjalanan.',
    rating: 5,
    program: 'Shadow Work Dasar',
  },
  {
    id: 't006',
    name: 'Bagas Pratama',
    location: 'Bali',
    memberSince: '10 bulan',
    avatar: '🌺',
    text: 'Audionya berkualitas sangat tinggi. Meditasi malam hari jadi ritual yang saya tunggu-tunggu setiap hari. Tidur saya jauh lebih baik sekarang.',
    rating: 5,
    program: 'Meditasi Malam',
  },
]

// ─── MEMBERSHIP PLANS ─────────────────────────────────────────────────────────

export const plans: Plan[] = [
  {
    id: 'free',
    name: 'Penjelajah',
    price: 0,
    priceLabel: 'Rp0',
    period: 'Selamanya gratis',
    description: 'Mulai perjalananmu tanpa biaya',
    featured: false,
    features: [
      { text: 'Akses 50+ konten gratis', included: true },
      { text: '1 meditasi terbimbing per hari', included: true },
      { text: 'Jurnal refleksi dasar', included: true },
      { text: 'Progress tracker sederhana', included: true },
      { text: 'Kursus lengkap & seri terstruktur', included: false },
      { text: 'Download offline', included: false },
      { text: 'Live session & webinar', included: false },
      { text: 'Sesi 1-on-1 dengan coach', included: false },
    ],
    cta: 'Mulai gratis',
  },
  {
    id: 'basic',
    name: 'Jiwa',
    price: 99000,
    priceLabel: 'Rp99K',
    period: 'per bulan',
    description: 'Akses penuh untuk perjalanan transformasi',
    featured: true,
    trialDays: 7,
    features: [
      { text: 'Akses 2.400+ konten lengkap', included: true },
      { text: 'Semua kursus & seri terstruktur', included: true },
      { text: 'Jurnal & progress tracking harian', included: true },
      { text: 'Download untuk offline', included: true },
      { text: 'Live session bulanan', included: true },
      { text: 'Komunitas member aktif', included: true },
      { text: 'Sesi 1-on-1 dengan coach', included: false },
      { text: 'Program personalisasi eksklusif', included: false },
    ],
    cta: 'Coba 7 hari gratis',
  },
  {
    id: 'premium',
    name: 'Transformasi',
    price: 249000,
    priceLabel: 'Rp249K',
    period: 'per bulan',
    description: 'Pengalaman transformasi paling mendalam',
    featured: false,
    features: [
      { text: 'Semua fitur paket Jiwa', included: true },
      { text: 'Sesi 1-on-1 dengan coach (2x/bulan)', included: true },
      { text: 'Program personalisasi eksklusif', included: true },
      { text: 'Komunitas premium tertutup', included: true },
      { text: 'Akses konten baru pertama kali', included: true },
      { text: 'Sertifikat penyelesaian program', included: true },
      { text: 'Priority support', included: true },
      { text: 'Rekaman live session eksklusif', included: true },
    ],
    cta: 'Mulai transformasi',
  },
]

// ─── INSTRUCTORS ──────────────────────────────────────────────────────────────

export const instructors = [
  {
    id: 'i001',
    name: 'Rina Sari Dewi',
    title: 'Trauma Healing Coach · Psikolog Transpersonal',
    bio: 'Rina adalah praktisi healing berpengalaman 12 tahun yang menggabungkan pendekatan psikologi modern dengan kearifan spiritual Timur. Ia telah membantu lebih dari 5.000 klien.',
    avatar: '🌸',
    specialties: ['Inner Child', 'Trauma', 'Meditasi', 'Breathwork'],
    totalContent: 24,
    followers: 18420,
  },
  {
    id: 'i002',
    name: 'Bima Sakti',
    title: 'Psikolog Transpersonal · Jungian Analyst',
    bio: 'Lulus dari Universitas Indonesia dan melanjutkan studi di Zurich Jung Institute. Spesialisasi dalam shadow work, analisis mimpi, dan integrasi psikospiritual.',
    avatar: '🌿',
    specialties: ['Shadow Work', 'Psikologi Jung', 'Dreamwork', 'Emosional'],
    totalContent: 18,
    followers: 12300,
  },
  {
    id: 'i003',
    name: 'Sekar Ayu',
    title: 'Mindfulness Educator · MBSR Certified',
    bio: 'Certified mindfulness educator dengan training di Center for Mindfulness, UMass Medical School. Telah mengajarkan mindfulness kepada lebih dari 3.000 orang di Indonesia.',
    avatar: '🌺',
    specialties: ['Mindfulness', 'MBSR', 'Manifestasi', 'Affirmasi'],
    totalContent: 31,
    followers: 24100,
  },
]

// ─── CATEGORIES ───────────────────────────────────────────────────────────────

export const categories = [
  { id: 'semua', label: 'Semua', emoji: '✨' },
  { id: 'meditasi', label: 'Meditasi', emoji: '🧘' },
  { id: 'emosional', label: 'Emosional', emoji: '💙' },
  { id: 'inner-child', label: 'Inner Child', emoji: '🌱' },
  { id: 'shadow-work', label: 'Shadow Work', emoji: '🌑' },
  { id: 'breathwork', label: 'Breathwork', emoji: '💨' },
  { id: 'spiritual', label: 'Spiritual', emoji: '🌙' },
  { id: 'manifestasi', label: 'Manifestasi', emoji: '💫' },
  { id: 'mindfulness', label: 'Mindfulness', emoji: '☀️' },
]

// ─── DUMMY USER STATE ─────────────────────────────────────────────────────────

export const dummyUser = {
  id: 'u001',
  name: 'Tegar',
  email: 'tegar@example.com',
  avatar: '🌊',
  plan: 'basic' as Tier,
  joinedAt: '2024-03-01',
  streak: 12,
  totalMinutes: 840,
  completedContent: ['c001', 'c004', 'c007', 'c008', 'c009'],
  inProgress: [
    { contentId: 'c002', progress: 70 },
    { contentId: 'c006', progress: 30 },
    { contentId: 'c012', progress: 55 },
  ],
  savedContent: ['c003', 'c005', 'c011'],
  enrolledCourses: ['course001', 'course003'],
  journalEntries: [
    { date: '2024-05-06', mood: 4, text: 'Hari ini terasa lebih tenang setelah meditasi pagi.' },
    { date: '2024-05-05', mood: 3, text: 'Pikiran masih cukup ramai, tapi breathwork membantu.' },
    { date: '2024-05-04', mood: 5, text: 'Sesi inner child tadi sangat mengharukan. Banyak hal yang muncul.' },
    { date: '2024-05-03', mood: 3, text: 'Merasa lelah. Melakukan meditasi singkat 15 menit.' },
    { date: '2024-05-02', mood: 4, text: 'Progress di program 30 hari sudah episode 5. Terasa lebih ringan.' },
  ],
}
