# API Documentation - Jarem Website

Dokumentasi lengkap untuk semua API endpoints yang tersedia di website Jarem.

## Base URL
```
http://localhost:3000/api
```

## Response Format

### Success Response
```json
{
  "success": true,
  "message": "Operation successful",
  "data": { ... }
}
```

### Error Response
```json
{
  "success": false,
  "message": "Error message",
  "errors": ["Error detail 1", "Error detail 2"]
}
```

---

## 📦 Products API

### GET /api/products
Mengambil semua produk.

**Response:**
```json
{
  "success": true,
  "message": "Products retrieved successfully",
  "data": [
    {
      "id": "1",
      "name": "Teh Jahe Herbal",
      "description": "...",
      "longDescription": "...",
      "price": 25000,
      "image": "/images/products/jahe.jpg",
      "category": "Hangat",
      "featured": true,
      "benefits": ["Manfaat 1", "Manfaat 2"],
      "composition": ["Bahan 1", "Bahan 2"],
      "certifications": ["BPOM", "Halal"]
    }
  ]
}
```

### GET /api/products/[id]
Mengambil produk berdasarkan ID.

**Response:**
```json
{
  "success": true,
  "message": "Product retrieved successfully",
  "data": { ... }
}
```

### POST /api/products
Membuat produk baru.

**Request Body:**
```json
{
  "name": "Produk Baru",
  "description": "Deskripsi singkat",
  "longDescription": "Deskripsi panjang",
  "price": 30000,
  "image": "/images/product.jpg",
  "category": "Kategori",
  "featured": false,
  "benefits": ["Manfaat 1", "Manfaat 2"],
  "composition": ["Bahan 1", "Bahan 2"],
  "certifications": ["BPOM", "Halal"]
}
```

**Required Fields:**
- `name` (string)
- `description` (string)
- `longDescription` (string)
- `price` (number)
- `image` (string)
- `category` (string)
- `benefits` (array, min 1 item)
- `composition` (array, min 1 item)
- `certifications` (array, min 1 item)

**Response:**
```json
{
  "success": true,
  "message": "Product created successfully",
  "data": {
    "id": "1737123456789-abc123"
  }
}
```

### PUT /api/products/[id]
Update produk yang sudah ada.

**Request Body:** (Semua field optional, hanya update field yang dikirim)
```json
{
  "name": "Nama Produk Updated",
  "price": 35000,
  "featured": true
}
```

**Response:**
```json
{
  "success": true,
  "message": "Product updated successfully",
  "data": { ... }
}
```

### DELETE /api/products/[id]
Menghapus produk.

**Response:**
```json
{
  "success": true,
  "message": "Product deleted successfully",
  "data": null
}
```

---

## 📝 Blog API

### GET /api/blog
Mengambil semua artikel blog.

**Response:**
```json
{
  "success": true,
  "message": "Blog posts retrieved successfully",
  "data": [
    {
      "id": "1",
      "title": "Judul Artikel",
      "excerpt": "Ringkasan artikel",
      "content": "Konten lengkap...",
      "author": "Penulis",
      "date": "2024-01-15",
      "image": "/images/blog/article.jpg",
      "category": "Kesehatan"
    }
  ]
}
```

### GET /api/blog/[id]
Mengambil artikel berdasarkan ID.

### POST /api/blog
Membuat artikel baru.

**Request Body:**
```json
{
  "title": "Judul Artikel",
  "excerpt": "Ringkasan artikel",
  "content": "Konten lengkap artikel...",
  "author": "Nama Penulis",
  "date": "2024-01-20",
  "image": "/images/blog/article.jpg",
  "category": "Kesehatan"
}
```

**Required Fields:**
- `title` (string)
- `excerpt` (string)
- `content` (string)
- `author` (string)
- `date` (string, format: YYYY-MM-DD)
- `image` (string)
- `category` (string)

### PUT /api/blog/[id]
Update artikel.

### DELETE /api/blog/[id]
Hapus artikel.

---

## ⭐ Testimonials API

### GET /api/testimonials
Mengambil semua testimoni.

**Response:**
```json
{
  "success": true,
  "message": "Testimonials retrieved successfully",
  "data": [
    {
      "id": "1",
      "name": "Nama Pelanggan",
      "role": "Pekerjaan",
      "image": "/images/testimonials/testimonial-1.jpg",
      "rating": 5,
      "comment": "Komentar pelanggan...",
      "product": "Nama Produk"
    }
  ]
}
```

### GET /api/testimonials/[id]
Mengambil testimoni berdasarkan ID.

### POST /api/testimonials
Membuat testimoni baru.

**Request Body:**
```json
{
  "name": "Nama Pelanggan",
  "role": "Pekerjaan",
  "image": "/images/testimonial.jpg",
  "rating": 5,
  "comment": "Komentar pelanggan...",
  "productId": "product-id-123"
}
```

**Required Fields:**
- `name` (string)
- `role` (string)
- `image` (string)
- `rating` (number, 1-5)
- `comment` (string)
- `productId` (string, optional)

### PUT /api/testimonials/[id]
Update testimoni.

### DELETE /api/testimonials/[id]
Hapus testimoni.

---

## 🏢 Company Info API

### GET /api/company
Mengambil informasi perusahaan.

**Response:**
```json
{
  "success": true,
  "message": "Company info retrieved successfully",
  "data": {
    "name": "Jarem",
    "tagline": "Segarkan Tubuh, Alami dari Alam",
    "vision": "Visi perusahaan...",
    "mission": ["Misi 1", "Misi 2"],
    "philosophy": "Filosofi perusahaan...",
    "address": "Alamat lengkap",
    "phone": "+62 812 3456 7890",
    "email": "info@jarem.com",
    "whatsapp": "6281234567890"
  }
}
```

### PUT /api/company
Update informasi perusahaan.

**Request Body:** (Semua field optional)
```json
{
  "name": "Jarem Updated",
  "tagline": "Tagline baru",
  "phone": "+62 812 3456 7890",
  "mission": ["Misi 1", "Misi 2", "Misi 3"]
}
```

---

## 📧 Contacts API

### GET /api/contacts
Mengambil semua pesan kontak (admin only).

**Response:**
```json
{
  "success": true,
  "message": "Contacts retrieved successfully",
  "data": [
    {
      "id": 1,
      "name": "Nama Pengirim",
      "email": "email@example.com",
      "phone": "081234567890",
      "subject": "Subjek pesan",
      "message": "Isi pesan...",
      "created_at": "2024-01-20T10:30:00.000Z"
    }
  ]
}
```

### POST /api/contacts
Menyimpan pesan dari form kontak.

**Request Body:**
```json
{
  "name": "Nama Lengkap",
  "email": "email@example.com",
  "phone": "081234567890",
  "subject": "Subjek Pesan",
  "message": "Isi pesan lengkap..."
}
```

**Required Fields:**
- `name` (string)
- `email` (string, valid email format)
- `subject` (string)
- `message` (string)
- `phone` (string, optional)

**Response:**
```json
{
  "success": true,
  "message": "Contact message saved successfully",
  "data": null
}
```

### POST /api/contact
Alias untuk `/api/contacts` (POST) - untuk backward compatibility.

---

## 🔒 Error Codes

- `400` - Bad Request (Validation error)
- `404` - Not Found (Resource tidak ditemukan)
- `500` - Internal Server Error (Server error)

---

## 📝 Contoh Penggunaan

### JavaScript/TypeScript (Fetch API)

```javascript
// GET Products
const response = await fetch('http://localhost:3000/api/products');
const result = await response.json();
console.log(result.data);

// POST Product
const newProduct = {
  name: "Produk Baru",
  description: "Deskripsi",
  longDescription: "Deskripsi panjang",
  price: 30000,
  image: "/images/product.jpg",
  category: "Kategori",
  featured: false,
  benefits: ["Manfaat 1"],
  composition: ["Bahan 1"],
  certifications: ["BPOM"]
};

const response = await fetch('http://localhost:3000/api/products', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
  },
  body: JSON.stringify(newProduct)
});

const result = await response.json();
console.log(result);
```

### cURL

```bash
# GET Products
curl http://localhost:3000/api/products

# POST Product
curl -X POST http://localhost:3000/api/products \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Produk Baru",
    "description": "Deskripsi",
    "longDescription": "Deskripsi panjang",
    "price": 30000,
    "image": "/images/product.jpg",
    "category": "Kategori",
    "benefits": ["Manfaat 1"],
    "composition": ["Bahan 1"],
    "certifications": ["BPOM"]
  }'

# PUT Product
curl -X PUT http://localhost:3000/api/products/123 \
  -H "Content-Type: application/json" \
  -d '{"name": "Updated Name", "price": 35000}'

# DELETE Product
curl -X DELETE http://localhost:3000/api/products/123
```

---

## 🛡️ Security Notes

1. **Validation**: Semua input sudah divalidasi sebelum disimpan ke database
2. **SQL Injection**: Menggunakan prepared statements untuk mencegah SQL injection
3. **Error Handling**: Error handling yang proper untuk semua endpoints
4. **Type Safety**: TypeScript digunakan untuk type safety

---

**Dokumentasi ini akan terus diupdate sesuai dengan perkembangan API.**

