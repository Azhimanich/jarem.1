import Link from 'next/link';
import { ArrowRight, Check } from 'lucide-react';
import { Product } from '@/lib/data';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const hasImage = Boolean(product.image);
  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 group">
      <div className="relative h-64 bg-gradient-to-br from-green-100 to-emerald-100 overflow-hidden">
        {product.image && (
          <img
            src={product.image}
            alt={product.name}
            className="absolute inset-0 w-full h-full object-cover"
            loading="lazy"
          />
        )}
        {!hasImage && (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-32 h-32 bg-green-600/20 rounded-full flex items-center justify-center">
              <span className="text-4xl font-bold text-green-600">J</span>
            </div>
          </div>
        )}
        {product.featured && (
          <div className="absolute top-4 right-4 bg-green-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
            Unggulan
          </div>
        )}
      </div>
      <div className="p-6">
        <h3 className="text-2xl font-bold text-gray-900 mb-2">{product.name}</h3>
        <p className="text-gray-600 mb-4 line-clamp-2">{product.description}</p>
        <div className="flex flex-wrap gap-2 mb-4">
          {product.certifications.slice(0, 2).map((cert) => (
            <span
              key={cert}
              className="px-2 py-1 bg-green-100 text-green-700 text-xs font-semibold rounded"
            >
              {cert}
            </span>
          ))}
        </div>
        <div className="flex items-center justify-between">
          <div>
            <p className="text-2xl font-bold text-green-600">
              Rp {product.price.toLocaleString('id-ID')}
            </p>
          </div>
          <Link
            href={`/products/${product.id}`}
            className="flex items-center space-x-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors group-hover:scale-105"
          >
            <span>Detail</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}

