import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function PrivacyPolicyPage() {
  return (
    <div className="pt-20">
      <section className="py-12 bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="inline-flex items-center text-green-600 hover:text-green-700 mb-6"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Kembali ke Beranda
          </Link>
          <h1 className="text-5xl font-bold text-gray-900 mb-4">Kebijakan Privasi</h1>
          <p className="text-gray-600">Terakhir diperbarui: {new Date().toLocaleDateString('id-ID', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
          <div className="prose prose-lg max-w-none">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">1. Pengenalan</h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              Jarem menghormati privasi Anda dan berkomitmen untuk melindungi informasi pribadi yang Anda 
              berikan kepada kami. Kebijakan Privasi ini menjelaskan bagaimana kami mengumpulkan, 
              menggunakan, dan melindungi informasi Anda saat menggunakan website kami.
            </p>

            <h2 className="text-3xl font-bold text-gray-900 mb-4 mt-12">2. Informasi yang Kami Kumpulkan</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              Kami dapat mengumpulkan informasi berikut:
            </p>
            <ul className="list-disc list-inside text-gray-700 space-y-2 mb-6">
              <li>Informasi pribadi yang Anda berikan (nama, email, nomor telepon, alamat)</li>
              <li>Informasi tentang penggunaan website (cookies, log data)</li>
              <li>Informasi transaksi dan pembayaran</li>
              <li>Informasi komunikasi yang Anda kirimkan melalui formulir kontak</li>
            </ul>

            <h2 className="text-3xl font-bold text-gray-900 mb-4 mt-12">3. Cara Kami Menggunakan Informasi</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              Kami menggunakan informasi yang dikumpulkan untuk:
            </p>
            <ul className="list-disc list-inside text-gray-700 space-y-2 mb-6">
              <li>Memproses dan memenuhi pesanan Anda</li>
              <li>Mengirimkan informasi produk dan promosi</li>
              <li>Meningkatkan layanan dan pengalaman pengguna</li>
              <li>Menanggapi pertanyaan dan permintaan Anda</li>
              <li>Memenuhi kewajiban hukum</li>
            </ul>

            <h2 className="text-3xl font-bold text-gray-900 mb-4 mt-12">4. Perlindungan Informasi</h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              Kami menggunakan teknologi keamanan yang tepat untuk melindungi informasi pribadi Anda 
              dari akses tidak sah, pengungkapan, atau kerusakan. Namun, tidak ada metode transmisi 
              melalui internet yang 100% aman, dan kami tidak dapat menjamin keamanan absolut.
            </p>

            <h2 className="text-3xl font-bold text-gray-900 mb-4 mt-12">5. Berbagi Informasi</h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              Kami tidak menjual, memperdagangkan, atau menyewakan informasi pribadi Anda kepada pihak ketiga. 
              Kami dapat membagikan informasi hanya dalam situasi tertentu, seperti memenuhi kewajiban hukum 
              atau dengan persetujuan Anda.
            </p>

            <h2 className="text-3xl font-bold text-gray-900 mb-4 mt-12">6. Cookies</h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              Website kami menggunakan cookies untuk meningkatkan pengalaman pengguna. Anda dapat mengatur 
              browser Anda untuk menolak cookies, namun hal ini dapat mempengaruhi fungsionalitas website.
            </p>

            <h2 className="text-3xl font-bold text-gray-900 mb-4 mt-12">7. Hak Anda</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              Anda memiliki hak untuk:
            </p>
            <ul className="list-disc list-inside text-gray-700 space-y-2 mb-6">
              <li>Mengakses informasi pribadi Anda</li>
              <li>Memperbarui atau memperbaiki informasi Anda</li>
              <li>Meminta penghapusan informasi Anda</li>
              <li>Menolak penggunaan informasi untuk tujuan tertentu</li>
            </ul>

            <h2 className="text-3xl font-bold text-gray-900 mb-4 mt-12">8. Perubahan Kebijakan</h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              Kami dapat memperbarui Kebijakan Privasi ini dari waktu ke waktu. Perubahan akan 
              dipublikasikan di halaman ini dengan tanggal pembaruan yang diperbarui.
            </p>

            <h2 className="text-3xl font-bold text-gray-900 mb-4 mt-12">9. Kontak</h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              Jika Anda memiliki pertanyaan tentang Kebijakan Privasi ini, silakan hubungi kami di:
            </p>
            <div className="bg-gray-50 p-6 rounded-lg">
              <p className="text-gray-700 mb-2"><strong>Email:</strong> info@jarem.com</p>
              <p className="text-gray-700 mb-2"><strong>Telepon:</strong> +62 812 3456 7890</p>
              <p className="text-gray-700"><strong>Alamat:</strong> Jl. Raya Herbal No. 123, Jakarta Selatan, 12345</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

