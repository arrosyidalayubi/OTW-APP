'use client';
import { useState } from 'react';

export default function OrderForm() {
  const [formData, setFormData] = useState({
    nama: '',
    whatsapp: '',
    layanan: 'Potong Panjang Celana',
    alamat: '',
    linkMaps: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validasi Dasar
    if (!formData.nama || !formData.whatsapp || !formData.alamat) {
      alert('Mohon lengkapi Nama, WhatsApp, dan Alamat Lengkap Anda!');
      return;
    }

    // PENTING UNTUK INVESTOR: Di sini kita buat simulasi alur "Direct to WhatsApp"
    // Sembari menunggu backend Worker kamu aktif sepenuhnya nanti.
    const textFormat = `*Pesanan Baru OTW Tailor!*%0A%0A` +
      `• *Nama:* ${formData.nama}%0A` +
      `• *WhatsApp:* ${formData.whatsapp}%0A` +
      `• *Layanan:* ${formData.layanan}%0A` +
      `• *Alamat & Patokan:* ${formData.alamat}%0A` +
      `• *Link Google Maps:* ${formData.linkMaps || 'Tidak dilampirkan'}%0A%0A` +
      `_Mohon tunggu konfirmasi dari Admin untuk penugasan Mitra terdekat._`;

    // Ganti dengan nomor WhatsApp Admin tim kamu nanti
    const adminNumber = '6281234567890'; 
    window.open(`https://wa.me/${adminNumber}?text=${textFormat}`, '_blank');
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2">Nama Lengkap</label>
          <input
            type="text"
            required
            placeholder="Contoh: Budi Santoso"
            className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all text-slate-800"
            value={formData.nama}
            onChange={(e) => setFormData({ ...formData, nama: e.target.value })}
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2">Nomor WhatsApp Aktif</label>
          <input
            type="tel"
            required
            placeholder="Contoh: 08123456789"
            className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all text-slate-800"
            value={formData.whatsapp}
            onChange={(e) => setFormData({ ...formData, whatsapp: e.target.value })}
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-700 mb-2">Jenis Layanan Utama</label>
        <select
          className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all text-slate-800"
          value={formData.layanan}
          onChange={(e) => setFormData({ ...formData, layanan: e.target.value })}
        >
          <option>Potong Panjang Celana</option>
          <option>Kecilkan Pinggang Celana</option>
          <option>Ganti Resleting Celana/Jaket</option>
          <option>Kecilkan Kemeja/Almamater</option>
          <option>Lainnya (Bisa didiskusikan via WA)</option>
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-700 mb-2">Alamat Lengkap & Patokan</label>
        <textarea
          required
          rows={3}
          placeholder="Contoh: Gang Anggrek No. 12, Pamulang Timur (Kos Ibu Siti, pagar hijau depan warung pecel lele)."
          className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all text-slate-800 placeholder:text-slate-400"
          value={formData.alamat}
          onChange={(e) => setFormData({ ...formData, alamat: e.target.value })}
        ></textarea>
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-700 mb-2">
          Link Shareloc Google Maps <span className="text-xs text-slate-400">(Sangat Dianjurkan)</span>
        </label>
        <input
          type="url"
          placeholder="Tempel link maps dari Google Maps Anda di sini..."
          className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all text-slate-800 placeholder:text-slate-400"
          value={formData.linkMaps}
          onChange={(e) => setFormData({ ...formData, linkMaps: e.target.value })}
        />
      </div>

      <button
        type="submit"
        className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-xl transition-all shadow-md hover:shadow-lg flex items-center justify-center gap-2"
      >
        <span>🚀</span> Panggil OTW Tailor Sekarang
      </button>
    </form>
  );
}