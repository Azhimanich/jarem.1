import { Product, BlogPost, Testimonial } from '@/lib/data';

// Validation functions
export function validateProduct(product: Partial<Product>): { valid: boolean; errors: string[] } {
  const errors: string[] = [];

  if (!product.name || product.name.trim().length === 0) {
    errors.push('Nama produk wajib diisi');
  }

  if (!product.description || product.description.trim().length === 0) {
    errors.push('Deskripsi produk wajib diisi');
  }

  if (!product.longDescription || product.longDescription.trim().length === 0) {
    errors.push('Deskripsi panjang produk wajib diisi');
  }

  if (!product.price || product.price <= 0) {
    errors.push('Harga produk harus lebih dari 0');
  }

  if (!product.category || product.category.trim().length === 0) {
    errors.push('Kategori produk wajib diisi');
  }

  if (!product.image || product.image.trim().length === 0) {
    errors.push('Gambar produk wajib diisi');
  }

  if (!product.benefits || product.benefits.length === 0) {
    errors.push('Minimal harus ada 1 manfaat produk');
  }

  if (!product.composition || product.composition.length === 0) {
    errors.push('Minimal harus ada 1 komposisi produk');
  }

  if (!product.certifications || product.certifications.length === 0) {
    errors.push('Minimal harus ada 1 sertifikasi produk');
  }

  return {
    valid: errors.length === 0,
    errors,
  };
}

export function validateBlogPost(post: Partial<BlogPost>): { valid: boolean; errors: string[] } {
  const errors: string[] = [];

  if (!post.title || post.title.trim().length === 0) {
    errors.push('Judul artikel wajib diisi');
  }

  if (!post.excerpt || post.excerpt.trim().length === 0) {
    errors.push('Ringkasan artikel wajib diisi');
  }

  if (!post.content || post.content.trim().length === 0) {
    errors.push('Konten artikel wajib diisi');
  }

  if (!post.author || post.author.trim().length === 0) {
    errors.push('Penulis artikel wajib diisi');
  }

  if (!post.date) {
    errors.push('Tanggal artikel wajib diisi');
  } else {
    const date = new Date(post.date);
    if (isNaN(date.getTime())) {
      errors.push('Format tanggal tidak valid');
    }
  }

  if (!post.category || post.category.trim().length === 0) {
    errors.push('Kategori artikel wajib diisi');
  }

  if (!post.image || post.image.trim().length === 0) {
    errors.push('URL gambar artikel wajib diisi');
  }

  return {
    valid: errors.length === 0,
    errors,
  };
}

export function validateTestimonial(testimonial: Partial<Testimonial>): { valid: boolean; errors: string[] } {
  const errors: string[] = [];

  if (!testimonial.name || testimonial.name.trim().length === 0) {
    errors.push('Nama wajib diisi');
  }

  if (!testimonial.role || testimonial.role.trim().length === 0) {
    errors.push('Peran wajib diisi');
  }

  if (!testimonial.comment || testimonial.comment.trim().length === 0) {
    errors.push('Komentar wajib diisi');
  }

  if (!testimonial.rating || testimonial.rating < 1 || testimonial.rating > 5) {
    errors.push('Rating harus antara 1-5');
  }

  if (!testimonial.image || testimonial.image.trim().length === 0) {
    errors.push('URL gambar wajib diisi');
  }

  return {
    valid: errors.length === 0,
    errors,
  };
}

export function validateContact(data: {
  name: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
}): { valid: boolean; errors: string[] } {
  const errors: string[] = [];

  if (!data.name || data.name.trim().length === 0) {
    errors.push('Nama wajib diisi');
  }

  if (!data.email || data.email.trim().length === 0) {
    errors.push('Email wajib diisi');
  } else {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(data.email)) {
      errors.push('Format email tidak valid');
    }
  }

  if (!data.subject || data.subject.trim().length === 0) {
    errors.push('Subjek wajib diisi');
  }

  if (!data.message || data.message.trim().length === 0) {
    errors.push('Pesan wajib diisi');
  }

  return {
    valid: errors.length === 0,
    errors,
  };
}

// Generate UUID
export function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
}

