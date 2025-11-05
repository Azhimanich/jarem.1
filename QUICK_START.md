# 🚀 Quick Start Guide - Jarem Website

Panduan cepat untuk menjalankan website Jarem di localhost.

## 📋 Prasyarat

Sebelum memulai, pastikan sudah terinstall:
- ✅ Node.js (versi 18 atau lebih baru)
- ✅ npm atau yarn
- ✅ MySQL Server (via XAMPP atau standalone)
- ✅ Git (opsional)

## 🎯 Langkah 1: Install Dependencies

Jika belum, install semua dependencies:

```bash
npm install
```

## 🎯 Langkah 2: Setup Database MySQL

### 2.1 Buat Database

Buka phpMyAdmin (http://localhost/phpmyadmin) atau MySQL Command Line:

```sql
CREATE DATABASE jarem_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

### 2.2 Import Schema

**Via phpMyAdmin:**
1. Buka http://localhost/phpmyadmin
2. Pilih database `jarem_db`
3. Klik tab "Import"
4. Upload file `database/schema.sql`
5. Klik "Go"

**Via Command Line:**
```bash
mysql -u root -p jarem_db < database/schema.sql
```

### 2.3 Setup Environment Variables

Buat file `.env` di root project:

```bash
# Windows
copy .env.example .env

# Linux/Mac
cp .env.example .env
```

Edit file `.env` dan sesuaikan:

```env
# Database Configuration
DATABASE_HOST=localhost
DATABASE_PORT=3306
DATABASE_USER=root
DATABASE_PASSWORD=
DATABASE_NAME=jarem_db

# Next.js
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

**Catatan:** 
- Untuk XAMPP, biasanya `DATABASE_PASSWORD` kosong
- Jika MySQL standalone, sesuaikan dengan password MySQL Anda

### 2.4 Seed Data Awal (Opsional)

Isi database dengan data dummy:

```bash
npm run seed
```

Ini akan mengisi:
- 6 produk herbal
- 3 artikel blog
- 6 testimoni pelanggan
- Informasi perusahaan

## 🎯 Langkah 3: Jalankan Development Server

```bash
npm run dev
```

Website akan berjalan di: **http://localhost:3000**

## 🎯 Langkah 4: Akses Website

Buka browser dan akses:
- **Homepage:** http://localhost:3000
- **Products:** http://localhost:3000/products
- **Blog:** http://localhost:3000/blog
- **Admin Panel:** http://localhost:3000/admin
- **API Products:** http://localhost:3000/api/products

## 🔧 Troubleshooting

### Error: "Cannot find module"
```bash
npm install
```

### Error: "Unknown database 'jarem_db'"
- Pastikan database sudah dibuat
- Cek konfigurasi di file `.env`

### Error: "Access denied for user"
- Cek username dan password di `.env`
- Pastikan MySQL server sudah running

### Error: "Port 3000 already in use"
Ganti port dengan:
```bash
PORT=3001 npm run dev
```

### Website tidak menampilkan data
- Pastikan sudah menjalankan `npm run seed`
- Website akan fallback ke static data jika database error (ini normal)

## 📝 Scripts yang Tersedia

```bash
# Development
npm run dev          # Jalankan development server

# Production
npm run build        # Build untuk production
npm start            # Jalankan production server

# Database
npm run seed         # Seed data ke database

# Linting
npm run lint         # Check code quality
```

## 🎨 Halaman yang Tersedia

- `/` - Homepage
- `/about` - Tentang Kami
- `/products` - Katalog Produk
- `/products/[id]` - Detail Produk
- `/blog` - Artikel Blog
- `/blog/[id]` - Detail Artikel
- `/testimonials` - Testimoni Pelanggan
- `/contact` - Kontak
- `/admin` - Admin Panel
- `/privacy-policy` - Kebijakan Privasi
- `/terms` - Syarat & Ketentuan
- `/disclaimer` - Disclaimer

## 🔌 API Endpoints

Lihat dokumentasi lengkap di `API_DOCUMENTATION.md`:

- `GET /api/products` - Semua produk
- `POST /api/products` - Buat produk baru
- `GET /api/products/[id]` - Detail produk
- `PUT /api/products/[id]` - Update produk
- `DELETE /api/products/[id]` - Hapus produk

Dan seterusnya untuk blog, testimonials, dll.

## 🎉 Selesai!

Website sudah berjalan. Selamat menggunakan! 🚀

---

**Butuh bantuan?** Cek file `DATABASE_SETUP.md` untuk setup database lebih detail.

