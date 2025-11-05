import { query } from './db';
import { Product, BlogPost, Testimonial } from './data';

// Product queries
export async function getProducts(): Promise<Product[]> {
  const products = await query<any[]>(
    'SELECT * FROM products ORDER BY created_at DESC'
  );

  const productsWithRelations = await Promise.all(
    products.map(async (product) => {
      const benefits = await query<any[]>(
        'SELECT benefit FROM product_benefits WHERE product_id = ?',
        [product.id]
      );
      const composition = await query<any[]>(
        'SELECT ingredient FROM product_composition WHERE product_id = ?',
        [product.id]
      );
      const certifications = await query<any[]>(
        'SELECT certification FROM product_certifications WHERE product_id = ?',
        [product.id]
      );

      return {
        id: product.id,
        name: product.name,
        description: product.description,
        longDescription: product.long_description,
        price: parseFloat(product.price),
        image: product.image,
        category: product.category,
        featured: Boolean(product.featured),
        benefits: benefits.map((b: any) => b.benefit),
        composition: composition.map((c: any) => c.ingredient),
        certifications: certifications.map((c: any) => c.certification),
      } as Product;
    })
  );

  return productsWithRelations;
}

export async function getProductById(id: string): Promise<Product | null> {
  if (!id) {
    return null;
  }
  
  const products = await query<any[]>(
    'SELECT * FROM products WHERE id = ?',
    [id]
  );

  if (!products || products.length === 0) {
    return null;
  }

  const product = products[0];

  const benefits = await query<any[]>(
    'SELECT benefit FROM product_benefits WHERE product_id = ?',
    [id]
  );
  const composition = await query<any[]>(
    'SELECT ingredient FROM product_composition WHERE product_id = ?',
    [id]
  );
  const certifications = await query<any[]>(
    'SELECT certification FROM product_certifications WHERE product_id = ?',
    [id]
  );

  return {
    id: product.id,
    name: product.name,
    description: product.description,
    longDescription: product.long_description,
    price: parseFloat(product.price),
    image: product.image,
    category: product.category,
    featured: Boolean(product.featured),
    benefits: benefits.map((b: any) => b.benefit),
    composition: composition.map((c: any) => c.ingredient),
    certifications: certifications.map((c: any) => c.certification),
  } as Product;
}

export async function getFeaturedProducts(): Promise<Product[]> {
  const products = await getProducts();
  return products.filter((p) => p.featured);
}

export async function getProductsByCategory(category: string): Promise<Product[]> {
  const products = await getProducts();
  return products.filter((p) => p.category === category);
}

// Blog queries
export async function getBlogPosts(): Promise<BlogPost[]> {
  const posts = await query<any[]>(
    'SELECT * FROM blog_posts ORDER BY date DESC'
  );

  return posts.map((post) => ({
    id: post.id,
    title: post.title,
    excerpt: post.excerpt,
    content: post.content,
    author: post.author,
    date: post.date.toISOString().split('T')[0],
    image: post.image,
    category: post.category,
  })) as BlogPost[];
}

export async function getBlogPostById(id: string): Promise<BlogPost | null> {
  if (!id) {
    return null;
  }
  
  const posts = await query<any[]>(
    'SELECT * FROM blog_posts WHERE id = ?',
    [id]
  );

  if (!posts || !Array.isArray(posts) || posts.length === 0) {
    return null;
  }

  const post = posts[0];
  
  // Handle date conversion safely
  let dateString = new Date().toISOString().split('T')[0];
  if (post.date) {
    if (post.date instanceof Date) {
      dateString = post.date.toISOString().split('T')[0];
    } else if (typeof post.date === 'string') {
      dateString = post.date.split('T')[0];
    }
  }
  
  return {
    id: post.id,
    title: post.title,
    excerpt: post.excerpt,
    content: post.content,
    author: post.author,
    date: dateString,
    image: post.image,
    category: post.category,
  } as BlogPost;
}

// Testimonial queries
export async function getTestimonials(): Promise<Testimonial[]> {
  const testimonials = await query<any[]>(
    `SELECT t.*, p.name as product_name 
     FROM testimonials t 
     LEFT JOIN products p ON t.product_id = p.id 
     ORDER BY t.created_at DESC`
  );

  return testimonials.map((t) => ({
    id: t.id,
    name: t.name,
    role: t.role,
    image: t.image,
    rating: t.rating,
    comment: t.comment,
    product: t.product_name || undefined,
  })) as Testimonial[];
}

// Company info query
export async function getCompanyInfo() {
  const info = await query<any[]>(
    'SELECT * FROM company_info ORDER BY id DESC LIMIT 1'
  );

  if (!info || info.length === 0) {
    return null;
  }

  const company = info[0];
  return {
    name: company.name,
    tagline: company.tagline,
    vision: company.vision,
    mission: JSON.parse(company.mission),
    philosophy: company.philosophy,
    address: company.address,
    phone: company.phone,
    email: company.email,
    whatsapp: company.whatsapp,
  };
}

// Contact form submission
export async function saveContact(data: {
  name: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
}) {
  await query(
    'INSERT INTO contacts (name, email, phone, subject, message) VALUES (?, ?, ?, ?, ?)',
    [data.name, data.email, data.phone || null, data.subject, data.message]
  );
}

export async function getContacts() {
  return await query<any[]>(
    'SELECT * FROM contacts ORDER BY created_at DESC'
  );
}

// Product CRUD operations
export async function createProduct(product: {
  name: string;
  description: string;
  longDescription: string;
  price: number;
  image: string;
  category: string;
  featured?: boolean;
  benefits: string[];
  composition: string[];
  certifications: string[];
}): Promise<string> {
  const id = `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
  
  await query(
    `INSERT INTO products (id, name, description, long_description, price, image, category, featured) 
     VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      id,
      product.name,
      product.description,
      product.longDescription,
      product.price,
      product.image,
      product.category,
      product.featured || false,
    ]
  );

  // Insert benefits
  for (const benefit of product.benefits) {
    await query(
      'INSERT INTO product_benefits (product_id, benefit) VALUES (?, ?)',
      [id, benefit]
    );
  }

  // Insert composition
  for (const ingredient of product.composition) {
    await query(
      'INSERT INTO product_composition (product_id, ingredient) VALUES (?, ?)',
      [id, ingredient]
    );
  }

  // Insert certifications
  for (const cert of product.certifications) {
    await query(
      'INSERT INTO product_certifications (product_id, certification) VALUES (?, ?)',
      [id, cert]
    );
  }

  return id;
}

export async function updateProduct(id: string, product: {
  name?: string;
  description?: string;
  longDescription?: string;
  price?: number;
  image?: string;
  category?: string;
  featured?: boolean;
  benefits?: string[];
  composition?: string[];
  certifications?: string[];
}): Promise<boolean> {
  // Update product
  const updates: string[] = [];
  const values: any[] = [];

  if (product.name !== undefined) {
    updates.push('name = ?');
    values.push(product.name);
  }
  if (product.description !== undefined) {
    updates.push('description = ?');
    values.push(product.description);
  }
  if (product.longDescription !== undefined) {
    updates.push('long_description = ?');
    values.push(product.longDescription);
  }
  if (product.price !== undefined) {
    updates.push('price = ?');
    values.push(product.price);
  }
  if (product.image !== undefined) {
    updates.push('image = ?');
    values.push(product.image);
  }
  if (product.category !== undefined) {
    updates.push('category = ?');
    values.push(product.category);
  }
  if (product.featured !== undefined) {
    updates.push('featured = ?');
    values.push(product.featured);
  }

  if (updates.length > 0) {
    values.push(id);
    await query(
      `UPDATE products SET ${updates.join(', ')} WHERE id = ?`,
      values
    );
  }

  // Update benefits if provided
  if (product.benefits !== undefined) {
    await query('DELETE FROM product_benefits WHERE product_id = ?', [id]);
    for (const benefit of product.benefits) {
      await query(
        'INSERT INTO product_benefits (product_id, benefit) VALUES (?, ?)',
        [id, benefit]
      );
    }
  }

  // Update composition if provided
  if (product.composition !== undefined) {
    await query('DELETE FROM product_composition WHERE product_id = ?', [id]);
    for (const ingredient of product.composition) {
      await query(
        'INSERT INTO product_composition (product_id, ingredient) VALUES (?, ?)',
        [id, ingredient]
      );
    }
  }

  // Update certifications if provided
  if (product.certifications !== undefined) {
    await query('DELETE FROM product_certifications WHERE product_id = ?', [id]);
    for (const cert of product.certifications) {
      await query(
        'INSERT INTO product_certifications (product_id, certification) VALUES (?, ?)',
        [id, cert]
      );
    }
  }

  return true;
}

export async function deleteProduct(id: string): Promise<boolean> {
  await query('DELETE FROM product_certifications WHERE product_id = ?', [id]);
  await query('DELETE FROM product_composition WHERE product_id = ?', [id]);
  await query('DELETE FROM product_benefits WHERE product_id = ?', [id]);
  await query('DELETE FROM products WHERE id = ?', [id]);
  return true;
}

// Blog CRUD operations
export async function createBlogPost(post: {
  title: string;
  excerpt: string;
  content: string;
  author: string;
  date: string;
  image: string;
  category: string;
}): Promise<string> {
  const id = `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
  
  await query(
    `INSERT INTO blog_posts (id, title, excerpt, content, author, date, image, category) 
     VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      id,
      post.title,
      post.excerpt,
      post.content,
      post.author,
      post.date,
      post.image,
      post.category,
    ]
  );

  return id;
}

export async function updateBlogPost(id: string, post: {
  title?: string;
  excerpt?: string;
  content?: string;
  author?: string;
  date?: string;
  image?: string;
  category?: string;
}): Promise<boolean> {
  const updates: string[] = [];
  const values: any[] = [];

  if (post.title !== undefined) {
    updates.push('title = ?');
    values.push(post.title);
  }
  if (post.excerpt !== undefined) {
    updates.push('excerpt = ?');
    values.push(post.excerpt);
  }
  if (post.content !== undefined) {
    updates.push('content = ?');
    values.push(post.content);
  }
  if (post.author !== undefined) {
    updates.push('author = ?');
    values.push(post.author);
  }
  if (post.date !== undefined) {
    updates.push('date = ?');
    values.push(post.date);
  }
  if (post.image !== undefined) {
    updates.push('image = ?');
    values.push(post.image);
  }
  if (post.category !== undefined) {
    updates.push('category = ?');
    values.push(post.category);
  }

  if (updates.length > 0) {
    values.push(id);
    await query(
      `UPDATE blog_posts SET ${updates.join(', ')} WHERE id = ?`,
      values
    );
  }

  return true;
}

export async function deleteBlogPost(id: string): Promise<boolean> {
  await query('DELETE FROM blog_posts WHERE id = ?', [id]);
  return true;
}

// Testimonial CRUD operations
export async function createTestimonial(testimonial: {
  name: string;
  role: string;
  image: string;
  rating: number;
  comment: string;
  productId?: string;
}): Promise<string> {
  const id = `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
  
  await query(
    `INSERT INTO testimonials (id, name, role, image, rating, comment, product_id) 
     VALUES (?, ?, ?, ?, ?, ?, ?)`,
    [
      id,
      testimonial.name,
      testimonial.role,
      testimonial.image,
      testimonial.rating,
      testimonial.comment,
      testimonial.productId || null,
    ]
  );

  return id;
}

export async function updateTestimonial(id: string, testimonial: {
  name?: string;
  role?: string;
  image?: string;
  rating?: number;
  comment?: string;
  productId?: string;
}): Promise<boolean> {
  const updates: string[] = [];
  const values: any[] = [];

  if (testimonial.name !== undefined) {
    updates.push('name = ?');
    values.push(testimonial.name);
  }
  if (testimonial.role !== undefined) {
    updates.push('role = ?');
    values.push(testimonial.role);
  }
  if (testimonial.image !== undefined) {
    updates.push('image = ?');
    values.push(testimonial.image);
  }
  if (testimonial.rating !== undefined) {
    updates.push('rating = ?');
    values.push(testimonial.rating);
  }
  if (testimonial.comment !== undefined) {
    updates.push('comment = ?');
    values.push(testimonial.comment);
  }
  if (testimonial.productId !== undefined) {
    updates.push('product_id = ?');
    values.push(testimonial.productId);
  }

  if (updates.length > 0) {
    values.push(id);
    await query(
      `UPDATE testimonials SET ${updates.join(', ')} WHERE id = ?`,
      values
    );
  }

  return true;
}

export async function deleteTestimonial(id: string): Promise<boolean> {
  await query('DELETE FROM testimonials WHERE id = ?', [id]);
  return true;
}

// Company Info operations
export async function updateCompanyInfo(info: {
  name?: string;
  tagline?: string;
  vision?: string;
  mission?: string[];
  philosophy?: string;
  address?: string;
  phone?: string;
  email?: string;
  whatsapp?: string;
}): Promise<boolean> {
  const updates: string[] = [];
  const values: any[] = [];

  if (info.name !== undefined) {
    updates.push('name = ?');
    values.push(info.name);
  }
  if (info.tagline !== undefined) {
    updates.push('tagline = ?');
    values.push(info.tagline);
  }
  if (info.vision !== undefined) {
    updates.push('vision = ?');
    values.push(info.vision);
  }
  if (info.mission !== undefined) {
    updates.push('mission = ?');
    values.push(JSON.stringify(info.mission));
  }
  if (info.philosophy !== undefined) {
    updates.push('philosophy = ?');
    values.push(info.philosophy);
  }
  if (info.address !== undefined) {
    updates.push('address = ?');
    values.push(info.address);
  }
  if (info.phone !== undefined) {
    updates.push('phone = ?');
    values.push(info.phone);
  }
  if (info.email !== undefined) {
    updates.push('email = ?');
    values.push(info.email);
  }
  if (info.whatsapp !== undefined) {
    updates.push('whatsapp = ?');
    values.push(info.whatsapp);
  }

  // Check if company info exists
  const existing = await query<any[]>(
    'SELECT id FROM company_info LIMIT 1'
  );

  if (existing.length === 0) {
    // Create new record
    await query(
      `INSERT INTO company_info (name, tagline, vision, mission, philosophy, address, phone, email, whatsapp) 
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        info.name || '',
        info.tagline || '',
        info.vision || '',
        JSON.stringify(info.mission || []),
        info.philosophy || '',
        info.address || '',
        info.phone || '',
        info.email || '',
        info.whatsapp || '',
      ]
    );
  } else if (updates.length > 0) {
    // Update existing record
    await query(
      `UPDATE company_info SET ${updates.join(', ')} WHERE id = ?`,
      [...values, existing[0].id]
    );
  }

  return true;
}

