import { Star } from 'lucide-react';
import { testimonials as staticTestimonials } from '@/lib/data';
import { getTestimonials } from '@/lib/database';
import TestimonialCard from '@/components/TestimonialCard';

export default async function TestimonialsPage() {
  // Try to fetch from database, fallback to static data
  let testimonials;
  
  try {
    const dbTestimonials = await getTestimonials();
    testimonials = dbTestimonials.length > 0 ? dbTestimonials : staticTestimonials;
  } catch (error) {
    console.error('Database error, using static data:', error);
    testimonials = staticTestimonials;
  }
  
  const averageRating = testimonials.reduce((sum, t) => sum + t.rating, 0) / testimonials.length;

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
              Testimoni Pelanggan
            </h1>
            <p className="text-xl text-gray-700 leading-relaxed mb-8">
              Dengarkan pengalaman pelanggan kami yang telah merasakan manfaat produk herbal Jarem
            </p>
            <div className="flex items-center justify-center space-x-2">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-6 h-6 ${
                      i < Math.round(averageRating)
                        ? 'fill-yellow-400 text-yellow-400'
                        : 'text-gray-300'
                    }`}
                  />
                ))}
              </div>
              <span className="text-2xl font-bold text-gray-900 ml-2">
                {averageRating.toFixed(1)}
              </span>
              <span className="text-gray-600 ml-2">
                ({testimonials.length} ulasan)
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Grid */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial) => (
              <TestimonialCard key={testimonial.id} testimonial={testimonial} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-green-600 to-emerald-600 text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-4">Bergabunglah dengan Pelanggan Puas Kami</h2>
          <p className="text-xl mb-8 text-green-50">
            Rasakan sendiri manfaat produk herbal berkualitas dari Jarem
          </p>
          <a
            href="/products"
            className="inline-flex items-center px-8 py-4 bg-white text-green-600 rounded-lg font-semibold hover:bg-gray-100 transition-all transform hover:scale-105 shadow-lg"
          >
            Lihat Produk Kami
          </a>
        </div>
      </section>
    </div>
  );
}

