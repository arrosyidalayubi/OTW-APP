interface ServiceProps {
  nama: string;
  harga: string;
  jenis: string;
}

export default function ServiceCard({ nama, harga, jenis }: ServiceProps) {
  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200/60 hover:shadow-md transition-all">
      <div className="text-xs font-semibold text-blue-600 uppercase tracking-wider">{jenis}</div>
      <h3 className="mt-2 font-bold text-slate-800 text-lg leading-snug">{nama}</h3>
      <div className="mt-4 pt-4 border-t border-slate-100">
        <span className="text-xs text-slate-500 block">Estimasi Tarif</span>
        <span className="text-base font-extrabold text-slate-900">{harga}</span>
      </div>
    </div>
  );
}