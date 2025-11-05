export interface Product {
  id: string;
  name: string;
  description: string;
  longDescription: string;
  price: number;
  image: string;
  category: string;
  benefits: string[];
  composition: string[];
  certifications: string[];
  featured?: boolean;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  image: string;
  rating: number;
  comment: string;
  product?: string;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  author: string;
  date: string;
  image: string;
  category: string;
}

export const products: Product[] = [
  {
    id: '1',
    name: 'Teh Jahe Herbal',
    description: 'Minuman herbal hangat yang terbuat dari jahe pilihan untuk menghangatkan tubuh dan meningkatkan stamina.',
    longDescription: 'Teh Jahe Herbal kami terbuat dari jahe organik pilihan yang diolah dengan teknologi modern namun tetap menjaga khasiat alaminya. Minuman ini sangat cocok untuk dikonsumsi di pagi hari atau saat cuaca dingin untuk menghangatkan tubuh dan meningkatkan energi.',
    price: 25000,
    image: '/images/products/jahe.jpg',
    category: 'Hangat',
    benefits: [
      'Menghangatkan tubuh',
      'Meningkatkan stamina',
      'Meredakan gejala flu',
      'Meningkatkan sistem imun',
      'Membantu pencernaan'
    ],
    composition: [
      'Jahe organik (Zingiber officinale)',
      'Gula aren organik',
      'Madu murni',
      'Kayu manis',
      'Serai'
    ],
    certifications: ['BPOM', 'Halal', 'Organik'],
    featured: true
  },
  {
    id: '2',
    name: 'Jamu Kunyit Asam',
    description: 'Minuman tradisional yang menyegarkan dengan manfaat kesehatan yang luar biasa untuk wanita.',
    longDescription: 'Jamu Kunyit Asam adalah minuman tradisional Indonesia yang telah terbukti manfaatnya selama berabad-abad. Terbuat dari kunyit dan asam jawa pilihan, minuman ini sangat baik untuk kesehatan wanita dan membantu menjaga kecantikan alami.',
    price: 28000,
    image: '/images/products/kunyit-asam.jpg',
    category: 'Dingin',
    benefits: [
      'Menjaga kesehatan organ kewanitaan',
      'Mengurangi nyeri haid',
      'Mencerahkan kulit',
      'Meningkatkan metabolisme',
      'Mengurangi inflamasi'
    ],
    composition: [
      'Kunyit organik (Curcuma longa)',
      'Asam jawa',
      'Gula aren',
      'Daun pandan',
      'Garam himalaya'
    ],
    certifications: ['BPOM', 'Halal', 'Organik'],
    featured: true
  },
  {
    id: '3',
    name: 'Minuman Temulawak',
    description: 'Minuman herbal untuk meningkatkan nafsu makan dan menjaga kesehatan hati.',
    longDescription: 'Temulawak dikenal sebagai herbal yang sangat baik untuk kesehatan hati dan pencernaan. Minuman ini sangat cocok untuk anak-anak dan dewasa yang ingin meningkatkan nafsu makan secara alami.',
    price: 27000,
    image: '/images/products/temulawak.jpg',
    category: 'Kesehatan',
    benefits: [
      'Meningkatkan nafsu makan',
      'Menjaga kesehatan hati',
      'Meningkatkan daya tahan tubuh',
      'Membantu pencernaan',
      'Mengurangi mual'
    ],
    composition: [
      'Temulawak (Curcuma xanthorrhiza)',
      'Madu murni',
      'Gula aren',
      'Jahe',
      'Kayu manis'
    ],
    certifications: ['BPOM', 'Halal'],
    featured: true
  },
  {
    id: '4',
    name: 'Sari Kedelai Herbal',
    description: 'Minuman susu kedelai dengan campuran herbal untuk kesehatan dan kecantikan.',
    longDescription: 'Kombinasi sempurna antara sari kedelai organik dan herbal pilihan yang kaya akan protein dan antioksidan. Cocok untuk semua kalangan, termasuk vegetarian dan vegan.',
    price: 22000,
    image: '/images/products/sari-kedelai.jpg',
    category: 'Nutrisi',
    benefits: [
      'Kaya protein nabati',
      'Menjaga kesehatan jantung',
      'Mengurangi kolesterol',
      'Menjaga kesehatan tulang',
      'Sumber antioksidan'
    ],
    composition: [
      'Kedelai organik',
      'Gula aren',
      'Vanilla',
      'Jahe',
      'Kunyit'
    ],
    certifications: ['BPOM', 'Halal', 'Vegan', 'Organik']
  },
  {
    id: '5',
    name: 'Wedang Uwuh Premium',
    description: 'Minuman herbal tradisional Jawa dengan berbagai rempah pilihan untuk kesehatan menyeluruh.',
    longDescription: 'Wedang Uwuh adalah minuman herbal tradisional dari Jawa yang terdiri dari berbagai rempah berkualitas. Minuman ini sangat baik untuk menjaga kesehatan tubuh secara menyeluruh dan meningkatkan vitalitas.',
    price: 30000,
    image: '/images/products/wedang-uwuh.jpg',
    category: 'Hangat',
    benefits: [
      'Meningkatkan vitalitas',
      'Menjaga kesehatan saluran pernapasan',
      'Meningkatkan sirkulasi darah',
      'Mengurangi stress',
      'Meningkatkan kualitas tidur'
    ],
    composition: [
      'Kayu secang',
      'Jahe merah',
      'Kayu manis',
      'Cengkeh',
      'Kapulaga',
      'Serai',
      'Daun kayu putih'
    ],
    certifications: ['BPOM', 'Halal']
  },
  {
    id: '6',
    name: 'Bubuk Herbal Instan',
    description: 'Kemasan praktis bubuk herbal instan yang siap diseduh kapan saja.',
    longDescription: 'Solusi praktis untuk mendapatkan manfaat herbal kapan saja dan di mana saja. Tersedia dalam berbagai varian rasa dengan kemasan yang mudah dibawa.',
    price: 35000,
    image: '/images/products/bubuk-instan.jpg',
    category: 'Praktis',
    benefits: [
      'Praktis dan mudah dibawa',
      'Tahan lama',
      'Tetap menjaga khasiat herbal',
      'Cocok untuk perjalanan',
      'Berbagai varian rasa'
    ],
    composition: [
      'Ekstrak herbal pilihan',
      'Gula aren',
      'Susu bubuk',
      'Perisa alami',
      'Serat pangan'
    ],
    certifications: ['BPOM', 'Halal']
  }
];

export const testimonials: Testimonial[] = [
  {
    id: '1',
    name: 'Siti Nurhaliza',
    role: 'Ibu Rumah Tangga',
    image: '/images/testimonials/testimonial-1.jpg',
    rating: 5,
    comment: 'Teh Jahe Herbal dari Jarem sangat membantu saya menghangatkan tubuh di pagi hari. Rasanya enak dan tidak terlalu pedas. Keluarga saya juga suka!',
    product: 'Teh Jahe Herbal'
  },
  {
    id: '2',
    name: 'Budi Santoso',
    role: 'Karyawan Swasta',
    image: '/images/testimonials/testimonial-2.jpg',
    rating: 5,
    comment: 'Setelah rutin minum Jamu Kunyit Asam, kulit saya terlihat lebih cerah dan badan lebih segar. Produknya terjamin kualitasnya!',
    product: 'Jamu Kunyit Asam'
  },
  {
    id: '3',
    name: 'Dewi Lestari',
    role: 'Mahasiswa',
    image: '/images/testimonials/testimonial-3.jpg',
    rating: 5,
    comment: 'Minuman Temulawak membantu meningkatkan nafsu makan saya. Sekarang sudah tidak perlu lagi susah makan. Terima kasih Jarem!',
    product: 'Minuman Temulawak'
  },
  {
    id: '4',
    name: 'Ahmad Fauzi',
    role: 'Atlet',
    image: '/images/testimonials/testimonial-4.jpg',
    rating: 5,
    comment: 'Sebagai atlet, saya butuh minuman yang sehat dan alami. Jarem memberikan solusi yang tepat dengan produk herbal berkualitas tinggi.',
    product: 'Wedang Uwuh Premium'
  },
  {
    id: '5',
    name: 'Rina Wati',
    role: 'Guru',
    image: '/images/testimonials/testimonial-5.jpg',
    rating: 5,
    comment: 'Sari Kedelai Herbal sangat cocok untuk saya yang vegetarian. Rasanya enak dan memberikan energi yang cukup untuk aktivitas sehari-hari.',
    product: 'Sari Kedelai Herbal'
  },
  {
    id: '6',
    name: 'Hendra Wijaya',
    role: 'Pengusaha',
    image: '/images/testimonials/testimonial-6.jpg',
    rating: 5,
    comment: 'Bubuk Herbal Instan sangat praktis untuk dibawa saat business trip. Kualitas tetap terjaga meskipun dalam bentuk instan.',
    product: 'Bubuk Herbal Instan'
  }
];

export const blogPosts: BlogPost[] = [
  {
    id: '1',
    title: 'Manfaat Jahe untuk Kesehatan Tubuh',
    excerpt: 'Jahe tidak hanya sebagai bumbu masakan, tapi juga memiliki banyak manfaat kesehatan yang luar biasa.',
    content: 'Jahe adalah salah satu rempah yang paling populer di dunia...',
    author: 'Dr. Indah Sari',
    date: '2024-01-15',
    image: '/images/blog/jahe-benefits.jpg',
    category: 'Kesehatan'
  },
  {
    id: '2',
    title: 'Rahasia Kecantikan Alami dengan Kunyit',
    excerpt: 'Temukan bagaimana kunyit dapat membantu menjaga kecantikan kulit secara alami.',
    content: 'Kunyit telah digunakan selama berabad-abad dalam tradisi kecantikan...',
    author: 'Maya Putri',
    date: '2024-01-10',
    image: '/images/blog/kunyit-beauty.jpg',
    category: 'Kecantikan'
  },
  {
    id: '3',
    title: '5 Herbal Tradisional untuk Meningkatkan Imunitas',
    excerpt: 'Ketahui herbal tradisional Indonesia yang dapat membantu meningkatkan sistem kekebalan tubuh.',
    content: 'Indonesia kaya akan rempah dan herbal yang memiliki khasiat...',
    author: 'Dr. Ahmad Hidayat',
    date: '2024-01-05',
    image: '/images/blog/herbal-immunity.jpg',
    category: 'Kesehatan'
  }
];

export const companyInfo = {
  name: 'Jarem',
  tagline: 'Segarkan Tubuh, Alami dari Alam',
  vision: 'Menjadi perusahaan minuman herbal terdepan di Indonesia yang menyediakan produk berkualitas tinggi dengan bahan alami untuk kesehatan masyarakat.',
  mission: [
    'Menyediakan produk minuman herbal berkualitas tinggi dengan bahan alami pilihan',
    'Mengembangkan inovasi produk yang mengedepankan khasiat herbal tradisional',
    'Memberikan edukasi kepada masyarakat tentang manfaat herbal untuk kesehatan',
    'Menjaga kualitas produk dengan standar BPOM dan sertifikasi halal',
    'Membangun kemitraan yang saling menguntungkan dengan semua stakeholder'
  ],
  philosophy: 'Kami percaya bahwa alam menyediakan solusi terbaik untuk kesehatan. Dengan menggabungkan kearifan lokal tradisional dan teknologi modern, kami menghadirkan produk herbal yang berkualitas tinggi, aman, dan bermanfaat untuk kesehatan Anda.',
  address: 'Jl. Raya Herbal No. 123, Jakarta Selatan, 12345',
  phone: '+62 812 3456 7890',
  email: 'info@jarem.com',
  whatsapp: '6281234567890'
};

