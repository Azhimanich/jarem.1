import { Target, Eye, Heart, Users, Award, Leaf } from 'lucide-react';
import { companyInfo as staticCompanyInfo } from '@/lib/data';
import { getCompanyInfo } from '@/lib/database';

export default async function AboutPage() {
  // Try to fetch from database, fallback to static data
  let companyInfo;
  
  try {
    const dbCompanyInfo = await getCompanyInfo();
    companyInfo = dbCompanyInfo || staticCompanyInfo;
  } catch (error) {
    console.error('Database error, using static data:', error);
    companyInfo = staticCompanyInfo;
  }
  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
              Tentang Kami
            </h1>
            <p className="text-xl text-gray-700 leading-relaxed">
              Mengenal lebih dekat Jarem, perusahaan minuman herbal yang berkomitmen 
              menghadirkan produk berkualitas tinggi untuk kesehatan masyarakat Indonesia.
            </p>
          </div>
        </div>
      </section>

      {/* Sejarah */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl font-bold text-center mb-12 text-gray-900">
              Sejarah Perusahaan
            </h2>
            <div className="prose prose-lg max-w-none">
              <p className="text-gray-700 text-lg leading-relaxed mb-6">
                Jarem didirikan dengan visi untuk menghadirkan minuman herbal berkualitas tinggi 
                yang menggabungkan kearifan lokal tradisional Indonesia dengan teknologi modern. 
                Berawal dari kecintaan terhadap warisan herbal Nusantara, kami berkomitmen untuk 
                melestarikan dan mengembangkan produk herbal yang telah terbukti manfaatnya selama berabad-abad.
              </p>
              <p className="text-gray-700 text-lg leading-relaxed mb-6">
                Dengan dedikasi tinggi terhadap kualitas dan inovasi, Jarem telah berkembang menjadi 
                salah satu produsen minuman herbal terpercaya di Indonesia. Setiap produk kami 
                dibuat dengan bahan-bahan pilihan yang diolah dengan teknologi terkini namun tetap 
                menjaga khasiat alami herbal.
              </p>
              <p className="text-gray-700 text-lg leading-relaxed">
                Kami percaya bahwa kesehatan adalah investasi terbaik, dan produk herbal alami 
                adalah solusi terbaik untuk menjaga kesehatan tubuh secara menyeluruh.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Filosofi */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl font-bold text-center mb-12 text-gray-900">
              Filosofi Kami
            </h2>
            <div className="bg-white rounded-xl p-8 shadow-lg">
              <p className="text-xl text-gray-700 leading-relaxed italic text-center">
                "{companyInfo.philosophy}"
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Visi Misi */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
            {/* Visi */}
            <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-8 shadow-lg">
              <div className="flex items-center mb-6">
                <div className="w-16 h-16 bg-green-600 rounded-full flex items-center justify-center mr-4">
                  <Eye className="w-8 h-8 text-white" />
                </div>
                <h2 className="text-3xl font-bold text-gray-900">Visi</h2>
              </div>
              <p className="text-lg text-gray-700 leading-relaxed">
                {companyInfo.vision}
              </p>
            </div>

            {/* Misi */}
            <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-8 shadow-lg">
              <div className="flex items-center mb-6">
                <div className="w-16 h-16 bg-green-600 rounded-full flex items-center justify-center mr-4">
                  <Target className="w-8 h-8 text-white" />
                </div>
                <h2 className="text-3xl font-bold text-gray-900">Misi</h2>
              </div>
              <ul className="space-y-4">
                {companyInfo.mission.map((item: string, index: number) => (
                  <li key={index} className="flex items-start">
                    <div className="w-6 h-6 bg-green-600 rounded-full flex items-center justify-center mr-3 mt-1 flex-shrink-0">
                      <span className="text-white text-xs font-bold">{index + 1}</span>
                    </div>
                    <p className="text-lg text-gray-700">{item}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Nilai-nilai */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center mb-12 text-gray-900">
            Nilai-nilai Kami
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <div className="bg-white rounded-xl p-6 shadow-lg text-center hover:shadow-xl transition-shadow">
              <div className="w-16 h-16 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Leaf className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-2 text-gray-900">Kualitas</h3>
              <p className="text-gray-600">
                Kami selalu mengutamakan kualitas dalam setiap produk yang kami hasilkan
              </p>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-lg text-center hover:shadow-xl transition-shadow">
              <div className="w-16 h-16 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-2 text-gray-900">Integritas</h3>
              <p className="text-gray-600">
                Kami berkomitmen menjaga kejujuran dan transparansi dalam setiap aspek bisnis
              </p>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-lg text-center hover:shadow-xl transition-shadow">
              <div className="w-16 h-16 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-2 text-gray-900">Kepuasan Pelanggan</h3>
              <p className="text-gray-600">
                Kepuasan dan kesehatan pelanggan adalah prioritas utama kami
              </p>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-lg text-center hover:shadow-xl transition-shadow">
              <div className="w-16 h-16 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-2 text-gray-900">Inovasi</h3>
              <p className="text-gray-600">
                Kami terus berinovasi untuk menghadirkan produk yang lebih baik
              </p>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-lg text-center hover:shadow-xl transition-shadow">
              <div className="w-16 h-16 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Target className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-2 text-gray-900">Keberlanjutan</h3>
              <p className="text-gray-600">
                Kami peduli terhadap lingkungan dan keberlanjutan sumber daya alam
              </p>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-lg text-center hover:shadow-xl transition-shadow">
              <div className="w-16 h-16 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-2 text-gray-900">Kearifan Lokal</h3>
              <p className="text-gray-600">
                Kami menghargai dan melestarikan warisan herbal tradisional Indonesia
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-r from-green-600 to-emerald-600 text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-4">Bergabunglah dengan Kami</h2>
          <p className="text-xl mb-8 text-green-50">
            Mari bersama-sama menjaga kesehatan dengan produk herbal berkualitas
          </p>
          <a
            href={`https://wa.me/${companyInfo.whatsapp}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center px-8 py-4 bg-white text-green-600 rounded-lg font-semibold hover:bg-gray-100 transition-all transform hover:scale-105 shadow-lg"
          >
            Hubungi Kami
          </a>
        </div>
      </section>
    </div>
  );
}

