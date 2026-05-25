// src/app/page.tsx
import OrderForm from '../components/OrderForm';
import ServiceCard from '../components/ServiceCard';

export default function Home() {
  return (
    <main>
      {/* 1. HERO SECTION */}
      <section className="relative bg-linear-to-r from-blue-700 to-indigo-800 text-white py-20 px-6 lg:py-32">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="text-center lg:text-left">
            <span className="bg-blue-600 text-xs font-semibold px-3 py-1 rounded-full uppercase tracking-wider">
              Solusi Digital Jasa Tukang Vermak
            </span>
            <h1 className="text-4xl lg:text-6xl font-extrabold mt-4 leading-tight">
              Pakaian Rusak? <br />
              <span className="text-blue-300">OTW (On Tailor Way)</span> Aja!
            </h1>
            <p className="mt-6 text-lg text-blue-100 max-w-lg mx-auto lg:mx-0">
              Layanan vermak pakaian profesional yang bisa kamu panggil langsung ke depan rumah atau kosan dengan transparan, cepat, dan terpercaya.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row justify-center lg:justify-start gap-4">
              <a href="#order-section" className="bg-white text-blue-700 hover:bg-blue-50 font-bold px-8 py-4 rounded-xl shadow-lg transition-all text-center">
                Pesan Sekarang
              </a>
              <a href="#services" className="border border-blue-300 hover:bg-blue-600/30 font-semibold px-8 py-4 rounded-xl transition-all text-center">
                Lihat Daftar Harga
              </a>
            </div>
          </div>
          {/* Ilustrasi Mockup */}
          <div className="hidden lg:flex justify-center">
            <div className="w-112.5 h-75 bg-blue-600/40 border border-blue-400 rounded-2xl flex items-center justify-center text-blue-200 backdrop-blur-sm shadow-2xl">
              [Visual / Mockup Aplikasi OTW]
            </div>
          </div>
        </div>
      </section>

      {/* 2. VALUE PROPOSITION */}
      <section className="py-20 px-6 max-w-6xl mx-auto text-center">
        <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
          Mengapa Menggunakan OTW Tailor?
        </h2>
        <p className="mt-4 text-lg text-slate-600 max-w-2xl mx-auto">
          Kami menggabungkan kemudahan teknologi dengan keahlian lokal untuk memberikan layanan terbaik.
        </p>
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
            <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center text-blue-600 mx-auto font-bold text-xl">📍</div>
            <h3 className="mt-4 text-xl font-semibold text-slate-800">Layanan Panggil</h3>
            <p className="mt-2 text-slate-600 text-sm leading-relaxed">Tidak perlu repot mencari atau menunggu tukang keliling lewat. Mitra kami yang akan mendatangi lokasi Anda.</p>
          </div>
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
            <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center text-blue-600 mx-auto font-bold text-xl">💰</div>
            <h3 className="mt-4 text-xl font-semibold text-slate-800">Harga Transparan</h3>
            <p className="mt-2 text-slate-600 text-sm leading-relaxed">Sistem estimasi harga yang jelas sejak awal. Tidak ada lagi tawar-menawar harga yang membingungkan di lokasi.</p>
          </div>
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
            <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center text-blue-600 mx-auto font-bold text-xl">🤝</div>
            <h3 className="mt-4 text-xl font-semibold text-slate-800">Mitra Terkurasi</h3>
            <p className="mt-2 text-slate-600 text-sm leading-relaxed">Seluruh penjahit keliling yang tergabung telah melewati proses seleksi standar kualitas pengerjaan dan keramahan.</p>
          </div>
        </div>
      </section>

      {/* 3. KATALOG LAYANAN & HARGA */}
      <section id="services" className="bg-slate-100 py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-3xl font-bold tracking-tight text-slate-900">Katalog & Estimasi Tarif</h2>
            <p className="mt-3 text-slate-600">Daftar tarif standar untuk berbagai jenis perbaikan pakaian umum.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <ServiceCard nama="Potong Panjang Celana" harga="Rp 15.000 - Rp 20.000" jenis="Jeans, Chino, Bahan" />
            <ServiceCard nama="Kecilkan Pinggang Celana" harga="Rp 20.000 - Rp 25.000" jenis="Jeans, Chino, Kulot" />
            <ServiceCard nama="Ganti Resleting Celana/Jaket" harga="Rp 15.000 - Rp 30.000" jenis="YKK Premium / Standar" />
            <ServiceCard nama="Kecilkan Kemeja/Almamater" harga="Rp 25.000 - Rp 40.000" jenis="Potong Lengan, Samping" />
          </div>
        </div>
      </section>

      {/* 4. ORDER FORM SECTION */}
      <section id="order-section" className="py-20 px-6 max-w-4xl mx-auto">
        <div className="bg-white rounded-3xl shadow-xl border border-slate-100 p-8 md:p-12">
          <div className="text-center max-w-md mx-auto mb-10">
            <h2 className="text-3xl font-bold tracking-tight text-slate-900">Form Pemesanan OTW</h2>
            <p className="mt-2 text-slate-600">Isi data di bawah ini untuk memanggil mitra penjahit ke lokasi Anda.</p>
          </div>
          <OrderForm />
        </div>
      </section>
    </main>
  );
}