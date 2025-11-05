import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, Check, ShoppingCart, Phone, Award } from 'lucide-react';
import { products as staticProducts, companyInfo as staticCompanyInfo } from '@/lib/data';
import { getProductById, getProducts, getCompanyInfo } from '@/lib/database';
import ProductCard from '@/components/ProductCard';

interface ProductDetailPageProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function ProductDetailPage({ params }: ProductDetailPageProps) {
  // Await params first (Next.js 16 requirement)
  const { id } = await params;
  
  // Try to fetch from database, fallback to static data
  let product, products, companyInfo;
  
  try {
    product = await getProductById(id);
    if (!product) {
      product = staticProducts.find(p => p.id === id);
    }
    products = await getProducts();
    if (products.length === 0) {
      products = staticProducts;
    }
    companyInfo = await getCompanyInfo() || staticCompanyInfo;
  } catch (error) {
    console.error('Database error, using static data:', error);
    product = staticProducts.find(p => p.id === id);
    products = staticProducts;
    companyInfo = staticCompanyInfo;
  }

  if (!product) {
    notFound();
  }

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="py-12 bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            href="/products"
            className="inline-flex items-center text-green-600 hover:text-green-700 mb-6"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Kembali ke Katalog
          </Link>
        </div>
      </section>

      {/* Product Detail */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
            {/* Product Image */}
            <div className="relative">
              <div className="relative w-full h-96 lg:h-[500px] rounded-2xl overflow-hidden shadow-xl bg-gradient-to-br from-green-100 to-emerald-100">
                {product.image && (
                  <img
                    src={product.image}
                    alt={product.name}
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                )}
                {!product.image && (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-48 h-48 bg-green-600/20 rounded-full flex items-center justify-center">
                      <span className="text-6xl font-bold text-green-600">{product.name.charAt(0)}</span>
                    </div>
                  </div>
                )}
                {product.featured && (
                  <div className="absolute top-4 right-4 bg-green-600 text-white px-4 py-2 rounded-full text-sm font-semibold">
                    Produk Unggulan
                  </div>
                )}
              </div>
            </div>

            {/* Product Info */}
            <div>
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                {product.name}
              </h1>
              <div className="flex items-center space-x-4 mb-6">
                <span className="text-3xl font-bold text-green-600">
                  Rp {product.price.toLocaleString('id-ID')}
                </span>
              </div>

              <p className="text-lg text-gray-700 mb-6 leading-relaxed">
                {product.longDescription}
              </p>

              {/* Certifications */}
              <div className="mb-6">
                <h3 className="text-lg font-semibold mb-3 text-gray-900">Sertifikasi:</h3>
                <div className="flex flex-wrap gap-2">
                  {product.certifications.map((cert) => (
                    <span
                      key={cert}
                      className="inline-flex items-center px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm font-semibold"
                    >
                      <Award className="w-4 h-4 mr-1" />
                      {cert}
                    </span>
                  ))}
                </div>
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 mb-8">
                <a
                  href={`https://wa.me/${companyInfo.whatsapp}?text=Halo, saya tertarik dengan produk ${product.name}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center px-8 py-4 bg-green-600 text-white rounded-lg font-semibold hover:bg-green-700 transition-all transform hover:scale-105 shadow-lg"
                >
                  <ShoppingCart className="w-5 h-5 mr-2" />
                  Beli Sekarang
                </a>
                <a
                  href={`https://wa.me/${companyInfo.whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center px-8 py-4 border-2 border-green-600 text-green-600 rounded-lg font-semibold hover:bg-green-50 transition-all"
                >
                  <Phone className="w-5 h-5 mr-2" />
                  Hubungi Kami
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits & Composition */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
            {/* Manfaat */}
            <div className="bg-white rounded-xl p-8 shadow-lg">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Manfaat Produk</h2>
              <ul className="space-y-4">
                {product.benefits.map((benefit, index) => (
                  <li key={index} className="flex items-start">
                    <div className="w-6 h-6 bg-green-600 rounded-full flex items-center justify-center mr-3 mt-1 flex-shrink-0">
                      <Check className="w-4 h-4 text-white" />
                    </div>
                    <p className="text-gray-700 text-lg">{benefit}</p>
                  </li>
                ))}
              </ul>
            </div>

            {/* Komposisi */}
            <div className="bg-white rounded-xl p-8 shadow-lg">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Komposisi</h2>
              <ul className="space-y-4">
                {product.composition.map((item, index) => (
                  <li key={index} className="flex items-start">
                    <div className="w-6 h-6 bg-emerald-600 rounded-full flex items-center justify-center mr-3 mt-1 flex-shrink-0">
                      <span className="text-white text-xs font-bold">{index + 1}</span>
                    </div>
                    <p className="text-gray-700 text-lg">{item}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Related Products */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center mb-12 text-gray-900">
            Produk Lainnya
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {products
              .filter(p => p.id !== product.id)
              .slice(0, 3)
              .map((relatedProduct) => (
                <ProductCard key={relatedProduct.id} product={relatedProduct} />
              ))}
          </div>
        </div>
      </section>
    </div>
  );
}

