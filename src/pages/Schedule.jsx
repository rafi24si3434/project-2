import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { 
  HiCalendar, 
  HiSearch, 
  HiPlus, 
  HiClock, 
  HiUser, 
  HiDotsVertical 
} from "react-icons/hi";

export default function Schedule() {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");

  const data = [
    { id: 1, patient: "Andi Saputra", date: "2026-05-05", time: "09:00", doctor: "drg. Rina", status: "Menunggu" },
    { id: 2, patient: "Siti Aisyah", date: "2026-05-05", time: "10:30", doctor: "drg. Budi", status: "Selesai" },
    { id: 3, patient: "Budi Santoso", date: "2026-05-06", time: "13:00", doctor: "drg. Rina", status: "Dibatalkan" },
  ];

  const filtered = data.filter((item) =>
    item.patient.toLowerCase().includes(search.toLowerCase())
  );

  const statusStyle = (status) => {
    switch (status) {
      case "Selesai":
        return "bg-emerald-100 text-emerald-700 ring-1 ring-emerald-200";
      case "Menunggu":
        return "bg-sky-100 text-sky-700 ring-1 ring-sky-200";
      case "Dibatalkan":
        return "bg-rose-100 text-rose-700 ring-1 ring-rose-200";
      default:
        return "bg-slate-100 text-slate-600";
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] p-6 font-sans">
      <div className="max-w-6xl mx-auto space-y-7">
        
        {/* HEADER SECTION */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-6 rounded-3xl shadow-sm border border-blue-50">
          <div className="flex items-center gap-4">
            <div className="bg-blue-600 p-3 rounded-2xl shadow-lg shadow-blue-200 text-white">
              <HiCalendar className="text-2xl" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-slate-800">Penjadwalan Pasien</h1>
              <p className="text-slate-500 text-sm italic">Kelola antrian kunjungan dokter gigi</p>
            </div>
          </div>

          <button
            onClick={() => navigate("/schedule/add")}
            className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-2xl font-semibold transition-all hover:shadow-xl hover:shadow-blue-200 active:scale-95"
          >
            <HiPlus className="text-lg" />
            Atur Jadwal Baru
          </button>
        </div>

        {/* SEARCH BAR */}
        <div className="flex justify-start">
          <div className="relative w-full md:w-[400px]">
            <HiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 text-xl" />
            <input
              type="text"
              placeholder="Cari nama pasien..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-12 pr-4 py-3 rounded-2xl border border-slate-200 focus:outline-none focus:ring-4 focus:ring-blue-100 focus:border-blue-400 transition-all shadow-sm"
            />
          </div>
        </div>

        {/* SCHEDULE TABLE */}
        <div className="bg-white rounded-[2rem] shadow-xl shadow-slate-200/60 border border-slate-100 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-100">
                  <th className="px-6 py-5 text-left text-xs font-bold text-slate-500 uppercase tracking-wider">Detail Pasien</th>
                  <th className="px-6 py-5 text-left text-xs font-bold text-slate-500 uppercase tracking-wider">Waktu Kunjungan</th>
                  <th className="px-6 py-5 text-left text-xs font-bold text-slate-500 uppercase tracking-wider">Dokter Gigi</th>
                  <th className="px-6 py-5 text-left text-xs font-bold text-slate-500 uppercase tracking-wider">Status</th>
                  <th className="px-6 py-5 text-right text-xs font-bold text-slate-500 uppercase tracking-wider">Aksi</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-50">
                {filtered.map((item) => (
                  <tr key={item.id} className="hover:bg-blue-50/40 transition-colors group">
                    <td className="px-6 py-5 text-slate-700 font-semibold">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-slate-100 rounded-full flex items-center justify-center text-slate-400 group-hover:bg-blue-100 group-hover:text-blue-600 transition-colors">
                          <HiUser />
                        </div>
                        {item.patient}
                      </div>
                    </td>
                    <td className="px-6 py-5">
                      <div className="text-slate-700 font-medium">{item.date}</div>
                      <div className="flex items-center gap-1 text-slate-400 text-xs">
                        <HiClock /> {item.time} WIB
                      </div>
                    </td>
                    <td className="px-6 py-5">
                      <span className="text-blue-600 font-medium px-3 py-1 bg-blue-50 rounded-lg border border-blue-100">
                        {item.doctor}
                      </span>
                    </td>
                    <td className="px-6 py-5">
                      <span className={`px-3 py-1.5 text-[10px] rounded-full font-bold uppercase ${statusStyle(item.status)}`}>
                        {item.status}
                      </span>
                    </td>
                    <td className="px-6 py-5 text-right">
                      <div className="flex justify-end gap-3">
                        <button className="text-slate-400 hover:text-blue-600 transition-colors font-medium text-sm">Edit</button>
                        <span className="text-slate-200">|</span>
                        <button className="text-slate-400 hover:text-rose-600 transition-colors font-medium text-sm">Batal</button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* EMPTY STATE */}
          {filtered.length === 0 && (
            <div className="text-center py-20 bg-white">
              <div className="bg-slate-50 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <HiCalendar className="text-4xl text-slate-200" />
              </div>
              <h3 className="text-slate-800 font-bold">Jadwal tidak ditemukan</h3>
              <p className="text-slate-500 text-sm">Coba masukkan nama pasien yang berbeda.</p>
            </div>
          )}
        </div>

        {/* INFO CARD */}
        <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-3xl p-6 text-white flex flex-col md:flex-row items-center justify-between shadow-lg shadow-blue-200">
          <div className="space-y-1 text-center md:text-left">
            <p className="text-blue-100 text-sm">Ringkasan Hari Ini</p>
            <h4 className="text-xl font-bold">Anda memiliki {data.length} antrian yang terdaftar.</h4>
          </div>
          <div className="mt-4 md:mt-0 flex gap-4">
             <div className="text-center bg-white/10 px-4 py-2 rounded-2xl backdrop-blur-sm">
                <span className="block text-2xl font-bold text-white">2</span>
                <span className="text-[10px] uppercase text-blue-100">Menunggu</span>
             </div>
             <div className="text-center bg-white/10 px-4 py-2 rounded-2xl backdrop-blur-sm">
                <span className="block text-2xl font-bold text-white">1</span>
                <span className="text-[10px] uppercase text-blue-100">Selesai</span>
             </div>
          </div>
        </div>

      </div>
    </div>
  );
}