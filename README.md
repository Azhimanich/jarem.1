# Jarem - Website Company Profile Minuman Herbal

Website dinamis company profile untuk produk minuman herbal dengan desain modern menggunakan Next.js 16 dan Tailwind CSS.

## 🚀 Fitur Utama

### Halaman-halaman

1. **Beranda (Home)**
   - Hero section dengan tagline menarik
   - Highlight produk unggulan
   - Keunggulan produk (alami, tanpa pengawet, bersertifikat)
   - Testimoni pelanggan
   - Call-to-action buttons

2. **Tentang Kami (About)**
   - Sejarah perusahaan
   - Visi dan Misi
   - Filosofi perusahaan
   - Nilai-nilai perusahaan

3. **Produk (Products)**
   - Katalog produk lengkap dengan filter kategori
   - Pencarian produk
   - Detail produk dengan manfaat dan komposisi
   - Sertifikasi produk (BPOM, Halal, dll)
   - Produk terkait

4. **Artikel/Blog**
   - Artikel edukasi kesehatan
   - Tips hidup sehat
   - Kategori artikel
   - Artikel terkait

5. **Testimoni**
   - Ulasan pelanggan dengan rating
   - Filter berdasarkan produk
   - Rating rata-rata

6. **Kontak**
   - Formulir kontak
   - Informasi lengkap (alamat, telepon, email)
   - Integrasi WhatsApp
   - Google Maps (placeholder)

7. **Halaman Legal**
   - Kebijakan Privasi
   - Syarat & Ketentuan
   - Disclaimer Produk

8. **Admin Panel**
   - Manajemen produk
   - Manajemen artikel
   - Manajemen testimoni
   - Statistik dashboard

## 🛠️ Teknologi yang Digunakan

- **Next.js 16** - Framework React dengan App Router
- **TypeScript** - Type safety
- **Tailwind CSS 4** - Styling modern dan responsive
- **Lucide React** - Icon library
- **Framer Motion** - Animasi (ready to use)

## 📦 Instalasi & Menjalankan

### Quick Start

1. **Install dependencies:**
```bash
npm install
```

2. **Setup database MySQL:**
   - Buat database `jarem_db` di phpMyAdmin atau MySQL
   - Import file `database/schema.sql`
   - Buat file `.env` (copy dari `.env.example`) dan sesuaikan konfigurasi
   
3. **Seed data awal (opsional):**
```bash
npm run seed
```

4. **Jalankan development server:**
```bash
npm run dev
```

5. **Buka browser:**
   - Website: [http://localhost:3000](http://localhost:3000)
   - API: [http://localhost:3000/api/products](http://localhost:3000/api/products)

📖 **Panduan lengkap:** Lihat file `QUICK_START.md` untuk langkah-langkah detail

## 🏗️ Struktur Project

```
jarem/
├── app/                    # Next.js App Router
│   ├── about/             # Halaman Tentang Kami
│   ├── admin/             # Admin Panel
│   ├── blog/              # Halaman Blog/Artikel
│   ├── contact/           # Halaman Kontak
│   ├── products/          # Halaman Produk
│   ├── testimonials/      # Halaman Testimoni
│   ├── privacy-policy/    # Kebijakan Privasi
│   ├── terms/             # Syarat & Ketentuan
│   ├── disclaimer/        # Disclaimer
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Halaman Beranda
│   └── globals.css        # Global styles
├── components/            # Komponen React
│   ├── Header.tsx         # Header/Navigation
│   ├── Footer.tsx         # Footer
│   ├── ProductCard.tsx    # Card produk
│   └── TestimonialCard.tsx # Card testimoni
├── lib/                   # Utilities & Data
│   └── data.ts            # Data dummy produk, artikel, testimoni
└── public/                # Static files
```

## 🎨 Fitur Desain

- ✅ Desain modern dan responsif
- ✅ Gradient backgrounds yang menarik
- ✅ Animasi hover dan transitions
- ✅ Mobile-first design
- ✅ Dark/light mode ready (CSS variables)
- ✅ Smooth scrolling
- ✅ Custom scrollbar

## 📝 Data Dummy

Project ini sudah dilengkapi dengan data dummy untuk:
- 6 produk herbal (Teh Jahe, Jamu Kunyit Asam, Temulawak, dll)
- 3 artikel blog
- 6 testimoni pelanggan
- Informasi perusahaan

Semua data dapat diubah di file `lib/data.ts`

## 🔧 Konfigurasi

### Mengubah Informasi Perusahaan

Edit file `lib/data.ts` dan ubah object `companyInfo`:

```typescript
export const companyInfo = {
  name: 'Jarem',
  tagline: 'Segarkan Tubuh, Alami dari Alam',
  // ... lainnya
};
```

### Mengubah Warna Theme

Edit file `app/globals.css` untuk mengubah warna primary:

```css
:root {
  --primary:rgb(99, 226, 15); /* Green */
  --secondary: #f59e0b; /* Amber */
}
```

## 📱 Responsive Design

Website ini fully responsive untuk:
- 📱 Mobile (320px+)
- 📱 Tablet (768px+)
- 💻 Desktop (1024px+)
- 🖥️ Large Desktop (1280px+)

## 🚀 Deployment

### Build untuk Production

```bash
npm run build
npm start
```

### Deploy ke Vercel

1. Push project ke GitHub
2. Import project di [Vercel](https://vercel.com)
3. Deploy otomatis

### Deploy ke Platform Lain

Project ini dapat di-deploy ke platform apapun yang mendukung Next.js:
- Vercel (recommended)
- Netlify
- AWS Amplify
- DigitalOcean
- dll

## 📞 Kontak & Support

Untuk pertanyaan atau dukungan, silakan hubungi:
- Email: info@jarem.com
- Telepon: +62 812 3456 7890

## 📄 License

Project ini dibuat untuk keperluan portfolio dan pembelajaran.

## 🎯 Next Steps

Untuk mengembangkan website lebih lanjut, pertimbangkan:

1. **Integrasi Database**
   - Tambahkan database (PostgreSQL, MongoDB, dll)
   - Setup API routes untuk CRUD operations

2. **E-commerce Features**
   - Shopping cart
   - Payment gateway integration
   - Order management system

3. **Authentication**
   - Admin login
   - User accounts
   - Protected routes

4. **Content Management**
   - CMS integration (Strapi, Sanity, dll)
   - Image upload
   - Rich text editor

5. **SEO Optimization**
   - Meta tags optimization
   - Sitemap generation
   - Structured data (JSON-LD)

6. **Analytics**
   - Google Analytics
   - User tracking
   - Performance monitoring

---

**Dibuat dengan ❤️ menggunakan Next.js dan Tailwind CSS**
