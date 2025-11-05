import Link from 'next/link';
import { ArrowLeft, AlertTriangle } from 'lucide-react';

export default function DisclaimerPage() {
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
          <div className="flex items-center">
            <AlertTriangle className="w-8 h-8 text-yellow-600 mr-4" />
            <h1 className="text-5xl font-bold text-gray-900">Disclaimer Produk</h1>
          </div>
          <p className="text-gray-600 mt-2">Terakhir diperbarui: {new Date().toLocaleDateString('id-ID', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
          <div className="prose prose-lg max-w-none">
            <div className="bg-yellow-50 border-l-4 border-yellow-600 p-6 mb-8">
              <p className="text-yellow-800 font-semibold mb-2">PENTING: Baca dengan Seksama</p>
              <p className="text-yellow-700">
                Produk herbal Jarem adalah produk makanan/minuman, bukan obat. Produk kami tidak 
                dimaksudkan untuk mendiagnosis, mengobati, menyembuhkan, atau mencegah penyakit apapun.
              </p>
            </div>

            <h2 className="text-3xl font-bold text-gray-900 mb-4">1. Informasi Produk</h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              Semua informasi tentang produk, manfaat, dan khasiat yang disampaikan di website ini 
              adalah berdasarkan penelitian dan tradisi herbal. Informasi ini tidak dimaksudkan untuk 
              menggantikan saran medis profesional. Selalu konsultasikan dengan dokter atau ahli 
              kesehatan sebelum mengonsumsi produk herbal, terutama jika Anda memiliki kondisi 
              kesehatan tertentu.
            </p>

            <h2 className="text-3xl font-bold text-gray-900 mb-4 mt-12">2. Bukan Pengganti Perawatan Medis</h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              Produk herbal Jarem tidak dimaksudkan untuk menggantikan perawatan medis konvensional. 
              Jika Anda mengalami gejala penyakit atau kondisi medis, segera konsultasikan dengan 
              dokter. Jangan menghentikan atau mengurangi pengobatan medis yang sedang Anda jalani 
              tanpa berkonsultasi dengan dokter.
            </p>

            <h2 className="text-3xl font-bold text-gray-900 mb-4 mt-12">3. Reaksi Alergi</h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              Beberapa orang mungkin mengalami reaksi alergi terhadap bahan-bahan herbal tertentu. 
              Jika Anda memiliki alergi atau sensitivitas terhadap bahan tertentu, periksa komposisi 
              produk sebelum mengonsumsi. Jika Anda mengalami reaksi alergi setelah mengonsumsi 
              produk kami, segera hentikan penggunaan dan konsultasikan dengan dokter.
            </p>

            <h2 className="text-3xl font-bold text-gray-900 mb-4 mt-12">4. Kehamilan dan Menyusui</h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              Jika Anda sedang hamil, merencanakan kehamilan, atau sedang menyusui, konsultasikan 
              dengan dokter sebelum mengonsumsi produk herbal. Beberapa bahan herbal mungkin tidak 
              aman untuk dikonsumsi selama kehamilan atau menyusui.
            </p>

            <h2 className="text-3xl font-bold text-gray-900 mb-4 mt-12">5. Interaksi dengan Obat</h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              Produk herbal dapat berinteraksi dengan obat-obatan yang sedang Anda konsumsi. Jika 
              Anda sedang mengonsumsi obat resep atau obat bebas, konsultasikan dengan dokter atau 
              apoteker sebelum mengonsumsi produk herbal untuk menghindari interaksi yang tidak diinginkan.
            </p>

            <h2 className="text-3xl font-bold text-gray-900 mb-4 mt-12">6. Dosis dan Penggunaan</h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              Ikuti petunjuk penggunaan yang tertera pada kemasan produk. Jangan melebihi dosis 
              yang dianjurkan. Konsumsi berlebihan tidak akan memberikan manfaat lebih dan dapat 
              menyebabkan efek samping yang tidak diinginkan.
            </p>

            <h2 className="text-3xl font-bold text-gray-900 mb-4 mt-12">7. Penyimpanan</h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              Simpan produk sesuai dengan petunjuk penyimpanan yang tertera pada kemasan. Produk 
              yang disimpan dengan tidak benar dapat mengalami penurunan kualitas atau menjadi tidak 
              aman untuk dikonsumsi.
            </p>

            <h2 className="text-3xl font-bold text-gray-900 mb-4 mt-12">8. Tanggung Jawab</h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              Kami tidak bertanggung jawab atas penggunaan produk yang tidak sesuai dengan petunjuk 
              atau tanpa konsultasi dengan ahli kesehatan. Kami juga tidak bertanggung jawab atas 
              efek samping yang timbul akibat penggunaan produk yang tidak tepat atau interaksi 
              dengan kondisi medis atau obat lain.
            </p>

            <h2 className="text-3xl font-bold text-gray-900 mb-4 mt-12">9. Sertifikasi</h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              Produk kami telah terdaftar di BPOM dan memiliki sertifikasi halal. Namun, sertifikasi 
              ini tidak menjamin bahwa produk akan efektif untuk semua orang atau dalam semua kondisi. 
              Hasil dapat bervariasi tergantung pada individu.
            </p>

            <h2 className="text-3xl font-bold text-gray-900 mb-4 mt-12">10. Kontak</h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              Jika Anda memiliki pertanyaan tentang produk atau perlu konsultasi lebih lanjut, 
              silakan hubungi kami:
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

