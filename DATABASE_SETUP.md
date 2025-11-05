# Setup Database MySQL

Panduan lengkap untuk setup dan koneksi database MySQL dengan website Jarem.

## 📋 Persyaratan

- MySQL Server (versi 5.7 atau lebih baru)
- Node.js dan npm sudah terinstall
- XAMPP (jika menggunakan XAMPP)

## 🚀 Langkah-langkah Setup

### 1. Buat Database MySQL

Buka phpMyAdmin atau MySQL Command Line, lalu jalankan:

```sql
CREATE DATABASE jarem_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

Atau import file schema yang sudah disediakan:

```bash
mysql -u root -p < database/schema.sql
```

### 2. Konfigurasi Environment Variables

Buat file `.env` di root project (copy dari `.env.example`):

```bash
cp .env.example .env
```

Edit file `.env` dan sesuaikan dengan konfigurasi MySQL Anda:

```env
# Database Configuration
DATABASE_HOST=localhost
DATABASE_PORT=3306
DATABASE_USER=root
DATABASE_PASSWORD=          # Kosongkan jika tidak ada password
DATABASE_NAME=jarem_db

# Next.js
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

**Untuk XAMPP:**
```env
DATABASE_HOST=localhost
DATABASE_PORT=3306
DATABASE_USER=root
DATABASE_PASSWORD=          # Biasanya kosong untuk XAMPP
DATABASE_NAME=jarem_db
```

### 3. Import Schema Database

Jalankan SQL script untuk membuat tabel-tabel yang diperlukan:

**Option 1: Via phpMyAdmin**
1. Buka phpMyAdmin di browser (http://localhost/phpmyadmin)
2. Pilih database `jarem_db`
3. Klik tab "Import"
4. Upload file `database/schema.sql`
5. Klik "Go"

**Option 2: Via Command Line**
```bash
mysql -u root -p jarem_db < database/schema.sql
```

**Option 3: Via MySQL Workbench**
1. Buka MySQL Workbench
2. Connect ke database server
3. File > Run SQL Script
4. Pilih file `database/schema.sql`
5. Execute

### 4. Seed Data Awal

Jalankan seeder untuk mengisi data dummy:

```bash
npm run seed
```

Atau secara manual:

```bash
npx tsx database/seed.ts
```

Ini akan mengisi database dengan:
- 6 produk herbal
- 3 artikel blog
- 6 testimoni pelanggan
- Informasi perusahaan

### 5. Test Koneksi Database

Jalankan development server:

```bash
npm run dev
```

Buka browser dan akses http://localhost:3000. Jika website menampilkan data dari database, berarti koneksi berhasil!

## 🔍 Verifikasi Setup

### Cek Koneksi Database

Buat file test sederhana (opsional):

```typescript
// test-db.ts
import { testConnection } from './lib/db';

testConnection().then(connected => {
  console.log(connected ? '✅ Database connected!' : '❌ Database connection failed!');
});
```

Jalankan:
```bash
npx tsx test-db.ts
```

### Cek Data di Database

Buka phpMyAdmin dan cek tabel-tabel:
- `products` - harus ada 6 produk
- `blog_posts` - harus ada 3 artikel
- `testimonials` - harus ada 6 testimoni
- `company_info` - harus ada 1 record

## 🛠️ Troubleshooting

### Error: "Access denied for user"
- Pastikan username dan password di `.env` benar
- Cek apakah MySQL server sudah running

### Error: "Unknown database 'jarem_db'"
- Pastikan database sudah dibuat
- Cek nama database di `.env` sesuai dengan yang dibuat

### Error: "Table doesn't exist"
- Pastikan sudah menjalankan `database/schema.sql`
- Cek apakah semua tabel sudah dibuat

### Error: "Connection timeout"
- Pastikan MySQL server sudah running
- Cek port di `.env` (default 3306)
- Cek firewall settings

### Data tidak muncul di website
- Pastikan sudah menjalankan `npm run seed`
- Cek console untuk error messages
- Website akan fallback ke static data jika database error

## 📝 Struktur Database

### Tabel Utama:
- `products` - Data produk
- `product_benefits` - Manfaat produk
- `product_composition` - Komposisi produk
- `product_certifications` - Sertifikasi produk
- `blog_posts` - Artikel blog
- `testimonials` - Testimoni pelanggan
- `company_info` - Informasi perusahaan
- `contacts` - Pesan dari form kontak

### Relasi:
- `product_benefits.product_id` → `products.id`
- `product_composition.product_id` → `products.id`
- `product_certifications.product_id` → `products.id`
- `testimonials.product_id` → `products.id` (nullable)

## 🔄 Update Data

### Menambah Produk Baru

Via SQL:
```sql
INSERT INTO products (id, name, description, long_description, price, image, category, featured)
VALUES ('7', 'Produk Baru', 'Deskripsi', 'Deskripsi panjang', 30000, '/images/product.jpg', 'Kategori', 0);
```

Atau via Admin Panel (akan tersedia di update berikutnya)

### Menambah Artikel Baru

Via SQL:
```sql
INSERT INTO blog_posts (id, title, excerpt, content, author, date, image, category)
VALUES ('4', 'Judul Artikel', 'Ringkasan', 'Konten lengkap', 'Penulis', '2024-01-20', '/images/blog.jpg', 'Kesehatan');
```

## 📚 API Endpoints

Website sudah menyediakan API endpoints untuk akses data:

- `GET /api/products` - Ambil semua produk
- `GET /api/products/[id]` - Ambil produk by ID
- `GET /api/blog` - Ambil semua artikel
- `GET /api/blog/[id]` - Ambil artikel by ID
- `GET /api/testimonials` - Ambil semua testimoni
- `POST /api/contact` - Simpan pesan kontak

## 🔒 Keamanan

⚠️ **PENTING:**
- Jangan commit file `.env` ke repository
- Gunakan password yang kuat untuk production
- Backup database secara berkala
- Gunakan prepared statements (sudah diimplementasi)

## 📞 Support

Jika mengalami masalah, cek:
1. MySQL server status
2. File `.env` configuration
3. Database schema sudah diimport
4. Data sudah di-seed

---

**Selamat! Database MySQL sudah terhubung dengan website Jarem! 🎉**

