import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function TermsPage() {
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
          <h1 className="text-5xl font-bold text-gray-900 mb-4">Syarat & Ketentuan</h1>
          <p className="text-gray-600">Terakhir diperbarui: {new Date().toLocaleDateString('id-ID', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
          <div className="prose prose-lg max-w-none">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">1. Penerimaan Syarat</h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              Dengan mengakses dan menggunakan website Jarem, Anda menyetujui untuk terikat oleh 
              Syarat & Ketentuan ini. Jika Anda tidak setuju dengan syarat-syarat ini, mohon 
              untuk tidak menggunakan website kami.
            </p>

            <h2 className="text-3xl font-bold text-gray-900 mb-4 mt-12">2. Penggunaan Website</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              Anda setuju untuk menggunakan website ini hanya untuk tujuan yang sah dan tidak akan:
            </p>
            <ul className="list-disc list-inside text-gray-700 space-y-2 mb-6">
              <li>Melanggar hukum atau peraturan yang berlaku</li>
              <li>Mengganggu atau merusak keamanan website</li>
              <li>Menggunakan website untuk tujuan yang melanggar hak orang lain</li>
              <li>Menyebarkan malware atau kode berbahaya</li>
            </ul>

            <h2 className="text-3xl font-bold text-gray-900 mb-4 mt-12">3. Produk dan Harga</h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              Kami berusaha untuk memastikan informasi produk dan harga yang akurat. Namun, 
              kami berhak untuk memperbaiki kesalahan dan mengubah harga tanpa pemberitahuan 
              sebelumnya. Harga yang berlaku adalah harga pada saat pembayaran diterima.
            </p>

            <h2 className="text-3xl font-bold text-gray-900 mb-4 mt-12">4. Pemesanan dan Pembayaran</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              Ketentuan pemesanan:
            </p>
            <ul className="list-disc list-inside text-gray-700 space-y-2 mb-6">
              <li>Pemesanan dianggap sah setelah konfirmasi pembayaran diterima</li>
              <li>Pembayaran harus dilakukan sesuai dengan metode yang disepakati</li>
              <li>Kami berhak membatalkan pesanan jika pembayaran tidak diterima dalam waktu yang ditentukan</li>
              <li>Semua harga dalam Rupiah (IDR) kecuali disebutkan lain</li>
            </ul>

            <h2 className="text-3xl font-bold text-gray-900 mb-4 mt-12">5. Pengiriman</h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              Kami akan mengirimkan produk sesuai dengan alamat yang Anda berikan. Waktu pengiriman 
              dapat bervariasi tergantung lokasi dan metode pengiriman. Risiko kerusakan atau kehilangan 
              produk selama pengiriman menjadi tanggung jawab jasa pengiriman.
            </p>

            <h2 className="text-3xl font-bold text-gray-900 mb-4 mt-12">6. Retur dan Refund</h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              Kami menerima retur dan refund dalam kondisi tertentu sesuai dengan kebijakan yang berlaku. 
              Produk harus dikembalikan dalam kondisi baik dan tidak digunakan. Silakan hubungi kami 
              untuk informasi lebih lanjut tentang kebijakan retur dan refund.
            </p>

            <h2 className="text-3xl font-bold text-gray-900 mb-4 mt-12">7. Kekayaan Intelektual</h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              Semua konten di website ini, termasuk teks, gambar, logo, dan desain, adalah milik 
              Jarem dan dilindungi oleh hukum hak cipta. Anda tidak diperbolehkan untuk menyalin, 
              mendistribusikan, atau menggunakan konten tanpa izin tertulis dari kami.
            </p>

            <h2 className="text-3xl font-bold text-gray-900 mb-4 mt-12">8. Penafian</h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              Website ini disediakan "sebagaimana adanya" tanpa jaminan apapun. Kami tidak bertanggung 
              jawab atas kerugian yang timbul dari penggunaan website ini. Kami berusaha untuk menjaga 
              website tetap berjalan dengan baik, namun tidak dapat menjamin bahwa website akan selalu 
              bebas dari kesalahan atau gangguan.
            </p>

            <h2 className="text-3xl font-bold text-gray-900 mb-4 mt-12">9. Perubahan Syarat</h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              Kami berhak untuk mengubah Syarat & Ketentuan ini kapan saja. Perubahan akan efektif 
              setelah dipublikasikan di website. Penggunaan website setelah perubahan berarti Anda 
              menyetujui syarat-syarat yang baru.
            </p>

            <h2 className="text-3xl font-bold text-gray-900 mb-4 mt-12">10. Hukum yang Berlaku</h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              Syarat & Ketentuan ini diatur oleh dan ditafsirkan sesuai dengan hukum Republik Indonesia. 
              Setiap sengketa akan diselesaikan melalui pengadilan yang berwenang di Indonesia.
            </p>

            <h2 className="text-3xl font-bold text-gray-900 mb-4 mt-12">11. Kontak</h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              Jika Anda memiliki pertanyaan tentang Syarat & Ketentuan ini, silakan hubungi kami:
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

