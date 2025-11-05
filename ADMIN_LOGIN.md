# 🔐 Admin Login Guide

Panduan untuk login ke admin panel website Jarem.

## 📍 Akses Login

**URL Login:** http://localhost:3000/login

**URL Admin Panel:** http://localhost:3000/admin (akan redirect ke login jika belum authenticated)

## 🔑 Default Credentials

**Username:** `admin`  
**Password:** `admin123`

⚠️ **PENTING:** Ubah credentials ini di production!

## 🔧 Mengubah Credentials

Edit file `.env` dan tambahkan:

```env
ADMIN_USERNAME=your_username
ADMIN_PASSWORD=your_secure_password
```

Atau gunakan environment variables di production.

## 📋 Fitur Login

- ✅ Session-based authentication
- ✅ Secure cookie (httpOnly)
- ✅ Auto-redirect jika belum login
- ✅ Logout functionality
- ✅ Protected admin routes

## 🚀 Cara Login

1. Buka http://localhost:3000/login
2. Masukkan username dan password
3. Klik "Masuk"
4. Akan redirect otomatis ke `/admin`

## 🚪 Logout

Klik tombol "Logout" di pojok kanan atas admin panel.

## 🔒 Security Notes

- Session token disimpan di cookie (httpOnly untuk keamanan)
- Token berlaku selama 24 jam
- Untuk production, gunakan:
  - Password yang kuat
  - HTTPS
  - JWT dengan proper verification
  - Rate limiting untuk login attempts

## 🛠️ Troubleshooting

### Tidak bisa login?
- Pastikan credentials benar (default: admin/admin123)
- Cek browser console untuk error
- Clear cookies dan coba lagi

### Redirect loop?
- Clear cookies browser
- Pastikan middleware berjalan dengan benar

### Lupa password?
- Edit file `.env` dan ubah `ADMIN_PASSWORD`
- Restart development server

---

**Selamat menggunakan Admin Panel! 🎉**

