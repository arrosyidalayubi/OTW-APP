import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300 py-16 px-6 border-t border-slate-800">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
        {/* Kolom 1: Identitas & Deskripsi */}
        <div className="md:col-span-2">
          <div className="flex items-center gap-2 mb-6">
            <div className="w-8 h-8 bg-blue-500 text-white rounded-lg flex items-center justify-center font-bold text-lg">
              O
            </div>
            <span className="font-extrabold text-2xl text-white tracking-tight">
              OTW<span className="text-blue-500">Tailor</span>
            </span>
          </div>
          <p className="text-slate-400 text-sm leading-relaxed max-w-sm">
            Platform digitalisasi mitra penjahit keliling pertama di Indonesia. Menghadirkan layanan vermak pakaian langsung ke lokasi Anda dengan harga transparan dan pengerjaan terpercaya.
          </p>
        </div>

        {/* Kolom 2: Tautan Cepat */}
        <div>
          <h4 className="text-white font-bold mb-6 tracking-wide">Tautan Cepat</h4>
          <ul className="space-y-3 text-sm">
            <li><Link href="/" className="hover:text-blue-400 transition-colors">Beranda</Link></li>
            <li><Link href="#services" className="hover:text-blue-400 transition-colors">Katalog Layanan</Link></li>
            <li><Link href="#order-section" className="hover:text-blue-400 transition-colors">Form Pemesanan</Link></li>
            <li><Link href="#" className="hover:text-blue-400 transition-colors">Menjadi Mitra Kami</Link></li>
          </ul>
        </div>

        {/* Kolom 3: Kontak & Operasional */}
        <div>
          <h4 className="text-white font-bold mb-6 tracking-wide">Area Operasional</h4>
          <ul className="space-y-4 text-sm">
            <li className="flex items-start gap-3">
              <span className="text-blue-500 mt-0.5">📍</span>
              <span className="leading-relaxed">
                Kawasan Universitas Pamulang,<br />
                Tangerang Selatan, Banten.
              </span>
            </li>
            <li className="flex items-center gap-3">
              <span className="text-blue-500">✉️</span>
              <span>halo@otwtailor.id</span>
            </li>
            <li className="flex items-center gap-3">
              <span className="text-blue-500">📞</span>
              <span>0812-3456-7890</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-6xl mx-auto mt-16 pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-500">
        <p>&copy; 2026 OTW (On Tailor Way). Hak cipta dilindungi undang-undang.</p>
        <div className="flex space-x-6">
          <a href="#" className="hover:text-white transition-colors">Syarat & Ketentuan</a>
          <a href="#" className="hover:text-white transition-colors">Kebijakan Privasi</a>
        </div>
      </div>
    </footer>
  );
}