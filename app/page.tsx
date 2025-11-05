import Link from 'next/link';
import { ArrowRight, Check, Star, Leaf, Shield, Award } from 'lucide-react';
import { products as staticProducts, testimonials as staticTestimonials, companyInfo as staticCompanyInfo } from '@/lib/data';
import { getFeaturedProducts, getTestimonials, getCompanyInfo } from '@/lib/database';
import ProductCard from '@/components/ProductCard';
import TestimonialCard from '@/components/TestimonialCard';

export default async function Home() {
  // Try to fetch from database, fallback to static data
  let featuredProducts, testimonials, companyInfo;
  
  try {
    const dbProducts = await getFeaturedProducts();
    const dbTestimonials = await getTestimonials();
    const dbCompanyInfo = await getCompanyInfo();
    
    featuredProducts = dbProducts.length > 0 ? dbProducts.slice(0, 3) : staticProducts.filter(p => p.featured).slice(0, 3);
    testimonials = dbTestimonials.length > 0 ? dbTestimonials.slice(0, 3) : staticTestimonials.slice(0, 3);
    companyInfo = dbCompanyInfo || staticCompanyInfo;
  } catch (error) {
    console.error('Database error, using static data:', error);
    featuredProducts = staticProducts.filter(p => p.featured).slice(0, 3);
    testimonials = staticTestimonials.slice(0, 3);
    companyInfo = staticCompanyInfo;
  }

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="text-center lg:text-left animate-fade-in">
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
                {companyInfo.tagline}
          </h1>
              <p className="text-xl text-gray-700 mb-8 leading-relaxed">
                Temukan khasiat alam Indonesia melalui minuman herbal berkualitas tinggi. 
                100% alami, tanpa pengawet, dan bersertifikat halal untuk kesehatan optimal Anda.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Link
                  href="/products"
                  className="inline-flex items-center justify-center px-8 py-4 bg-green-600 text-white rounded-lg font-semibold hover:bg-green-700 transition-all transform hover:scale-105 shadow-lg hover:shadow-xl"
                >
                  Lihat Produk
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Link>
                <Link
                  href="/about"
                  className="inline-flex items-center justify-center px-8 py-4 bg-white text-green-600 rounded-lg font-semibold hover:bg-gray-50 transition-all border-2 border-green-600"
                >
                  Pelajari Lebih Lanjut
                </Link>
              </div>
            </div>
            <div className="relative">
              <div className="relative w-full h-96 lg:h-[500px] rounded-2xl overflow-hidden shadow-2xl">
                <div className="absolute inset-0 bg-gradient-to-br from-green-400 to-emerald-600 flex items-center justify-center">
                  <Leaf className="w-32 h-32 text-white/30" />
                </div>
                <div className="absolute inset-0 bg-black/10"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Keunggulan Produk */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Mengapa Memilih Jarem?
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Kami berkomitmen memberikan produk herbal terbaik dengan standar kualitas tertinggi
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center p-6 rounded-xl bg-gradient-to-br from-green-50 to-emerald-50 hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Leaf className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-2 text-gray-900">100% Alami</h3>
              <p className="text-gray-600">Terbuat dari bahan herbal pilihan tanpa bahan kimia berbahaya</p>
            </div>
            <div className="text-center p-6 rounded-xl bg-gradient-to-br from-green-50 to-emerald-50 hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-2 text-gray-900">Tanpa Pengawet</h3>
              <p className="text-gray-600">Diproses dengan teknologi modern tanpa tambahan pengawet kimia</p>
            </div>
            <div className="text-center p-6 rounded-xl bg-gradient-to-br from-green-50 to-emerald-50 hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="w-8 h-8 text-white" />
        </div>
              <h3 className="text-xl font-semibold mb-2 text-gray-900">Bersertifikat</h3>
              <p className="text-gray-600">Tersertifikasi BPOM dan Halal untuk jaminan kualitas</p>
            </div>
            <div className="text-center p-6 rounded-xl bg-gradient-to-br from-green-50 to-emerald-50 hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Check className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-2 text-gray-900">Teruji Klinis</h3>
              <p className="text-gray-600">Manfaat produk telah teruji dan terbukti secara klinis</p>
            </div>
          </div>
        </div>
      </section>

      {/* Produk Unggulan */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Produk Unggulan Kami
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Pilihan produk herbal terbaik untuk kesehatan dan kebugaran Anda
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          <div className="text-center">
            <Link
              href="/products"
              className="inline-flex items-center px-8 py-4 bg-green-600 text-white rounded-lg font-semibold hover:bg-green-700 transition-all transform hover:scale-105 shadow-lg"
            >
              Lihat Semua Produk
              <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Testimoni */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Apa Kata Pelanggan Kami?
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Kepuasan pelanggan adalah prioritas utama kami
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {testimonials.map((testimonial) => (
              <TestimonialCard key={testimonial.id} testimonial={testimonial} />
            ))}
          </div>
          <div className="text-center">
            <Link
              href="/testimonials"
              className="inline-flex items-center px-8 py-4 border-2 border-green-600 text-green-600 rounded-lg font-semibold hover:bg-green-50 transition-all"
            >
              Lihat Semua Testimoni
              <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-green-600 to-emerald-600 text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-4">Siap Memulai Hidup Sehat?</h2>
          <p className="text-xl mb-8 text-green-50">
            Hubungi kami sekarang dan dapatkan produk herbal berkualitas untuk kesehatan Anda
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href={`https://wa.me/${companyInfo.whatsapp}`}
            target="_blank"
            rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-8 py-4 bg-white text-green-600 rounded-lg font-semibold hover:bg-gray-100 transition-all transform hover:scale-105 shadow-lg"
            >
              Pesan Sekarang via WhatsApp
              <ArrowRight className="ml-2 w-5 h-5" />
            </a>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center px-8 py-4 bg-transparent border-2 border-white text-white rounded-lg font-semibold hover:bg-white/10 transition-all"
          >
              Hubungi Kami
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
