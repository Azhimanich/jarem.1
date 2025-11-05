import { query } from '../lib/db';
import { products, blogPosts, testimonials, companyInfo } from '../lib/data';

async function seedDatabase() {
  try {
    console.log('🌱 Starting database seeding...');

    // Clear existing data (with error handling for missing tables)
    console.log('Clearing existing data...');
    try {
      await query('DELETE FROM product_certifications');
    } catch (e: any) {
      if (!e.message.includes("doesn't exist")) throw e;
    }
    try {
      await query('DELETE FROM product_composition');
    } catch (e: any) {
      if (!e.message.includes("doesn't exist")) throw e;
    }
    try {
      await query('DELETE FROM product_benefits');
    } catch (e: any) {
      if (!e.message.includes("doesn't exist")) throw e;
    }
    try {
      await query('DELETE FROM testimonials');
    } catch (e: any) {
      if (!e.message.includes("doesn't exist")) throw e;
    }
    try {
      await query('DELETE FROM blog_posts');
    } catch (e: any) {
      if (!e.message.includes("doesn't exist")) throw e;
    }
    try {
      await query('DELETE FROM products');
    } catch (e: any) {
      if (!e.message.includes("doesn't exist")) throw e;
    }
    try {
      await query('DELETE FROM company_info');
    } catch (e: any) {
      if (!e.message.includes("doesn't exist")) throw e;
    }

    // Insert products
    console.log('Inserting products...');
    for (const product of products) {
      await query(
        `INSERT INTO products (id, name, description, long_description, price, image, category, featured) 
         VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          product.id,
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
          [product.id, benefit]
        );
      }

      // Insert composition
      for (const ingredient of product.composition) {
        await query(
          'INSERT INTO product_composition (product_id, ingredient) VALUES (?, ?)',
          [product.id, ingredient]
        );
      }

      // Insert certifications
      for (const cert of product.certifications) {
        await query(
          'INSERT INTO product_certifications (product_id, certification) VALUES (?, ?)',
          [product.id, cert]
        );
      }
    }

    // Insert blog posts
    console.log('Inserting blog posts...');
    for (const post of blogPosts) {
      await query(
        `INSERT INTO blog_posts (id, title, excerpt, content, author, date, image, category) 
         VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          post.id,
          post.title,
          post.excerpt,
          post.content,
          post.author,
          post.date,
          post.image,
          post.category,
        ]
      );
    }

    // Insert testimonials
    console.log('Inserting testimonials...');
    for (const testimonial of testimonials) {
      await query(
        `INSERT INTO testimonials (id, name, role, image, rating, comment, product_id) 
         VALUES (?, ?, ?, ?, ?, ?, ?)`,
        [
          testimonial.id,
          testimonial.name,
          testimonial.role,
          testimonial.image,
          testimonial.rating,
          testimonial.comment,
          testimonial.product ? products.find(p => p.name === testimonial.product)?.id || null : null,
        ]
      );
    }

    // Insert company info
    console.log('Inserting company info...');
    await query(
      `INSERT INTO company_info (name, tagline, vision, mission, philosophy, address, phone, email, whatsapp) 
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        companyInfo.name,
        companyInfo.tagline,
        companyInfo.vision,
        JSON.stringify(companyInfo.mission),
        companyInfo.philosophy,
        companyInfo.address,
        companyInfo.phone,
        companyInfo.email,
        companyInfo.whatsapp,
      ]
    );

    console.log('✅ Database seeding completed successfully!');
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    throw error;
  }
}

// Run seed if executed directly
if (require.main === module) {
  seedDatabase()
    .then(() => {
      console.log('Seeding process completed');
      process.exit(0);
    })
    .catch((error) => {
      console.error('Seeding process failed:', error);
      process.exit(1);
    });
}

export default seedDatabase;

