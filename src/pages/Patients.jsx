import { useState } from "react";
import { useNavigate } from "react-router-dom";
// Menggunakan Heroicons atau FontAwesome via react-icons
import { 
  HiUserAdd, 
  HiSearch, 
  HiPencilAlt, 
  HiTrash, 
  HiSupport 
} from "react-icons/hi";

export default function Patients() {
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  // Data dummy dengan sentuhan klinik gigi
  const data = [
    { id: 1, name: "Andi Saputra", gender: "L", age: 25, complaint: "Scaling Gigi", status: "Selesai" },
    { id: 2, name: "Siti Aisyah", gender: "P", age: 30, complaint: "Cabut Gigi Bungsu", status: "Menunggu" },
    { id: 3, name: "Budi Santoso", gender: "L", age: 40, complaint: "Pasang Behel", status: "Proses" },
    { id: 4, name: "Dewi Lestari", gender: "P", age: 28, complaint: "Tambal Gigi", status: "Selesai" },
  ];

  const filtered = data.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-8 font-sans">
      
      {/* WRAPPER UTAMA */}
      <div className="max-w-6xl mx-auto space-y-6">
        
        {/* HEADER SECTION */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-blue-900 flex items-center gap-2">
              <HiSupport className="text-blue-500" />
              Dental Care <span className="font-light text-blue-400">System</span>
            </h1>
            <p className="text-slate-500 text-sm italic">Manajemen Data Pasien Terintegrasi</p>
          </div>

          <button
            onClick={() => navigate("/patients/add")}
            className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-2.5 rounded-xl shadow-lg shadow-blue-200 transition-all active:scale-95 font-medium"
          >
            <HiUserAdd className="text-lg" />
            Pasien Baru
          </button>
        </div>

        {/* SEARCH & FILTER BAR */}
        <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 flex flex-wrap gap-4 items-center">
          <div className="relative flex-1 min-w-[280px]">
            <HiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-xl" />
            <input
              type="text"
              placeholder="Cari nama pasien atau keluhan..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-11 pr-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-4 focus:ring-blue-100 focus:border-blue-400 transition-all text-slate-700"
            />
          </div>
          <div className="text-slate-400 text-sm font-medium">
            Total: {filtered.length} Pasien
          </div>
        </div>

        {/* TABLE SECTION */}
        <div className="bg-white rounded-3xl shadow-xl shadow-slate-200/50 border border-slate-100 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-blue-600 text-white">
                  <th className="px-6 py-4 font-semibold text-sm uppercase">Pasien</th>
                  <th className="px-6 py-4 font-semibold text-sm uppercase">Info Medis</th>
                  <th className="px-6 py-4 font-semibold text-sm uppercase">Keluhan Utama</th>
                  <th className="px-6 py-4 font-semibold text-sm uppercase text-center">Status</th>
                  <th className="px-6 py-4 font-semibold text-sm uppercase text-right">Tindakan</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100">
                {filtered.map((p) => (
                  <tr key={p.id} className="hover:bg-blue-50/50 transition-colors group">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center font-bold">
                          {p.name.charAt(0)}
                        </div>
                        <span className="font-bold text-slate-700 group-hover:text-blue-700">{p.name}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-slate-600">
                      <div className="text-xs uppercase font-bold text-slate-400">JK / Umur</div>
                      {p.gender === "L" ? "Laki-laki" : "Perempuan"}, {p.age} th
                    </td>
                    <td className="px-6 py-4">
                      <span className="bg-slate-100 text-slate-700 px-3 py-1 rounded-md text-xs font-medium border border-slate-200">
                        {p.complaint}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <span
                        className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider
                          ${p.status === "Selesai" ? "bg-green-100 text-green-600" : 
                            p.status === "Proses" ? "bg-amber-100 text-amber-600" : 
                            "bg-blue-100 text-blue-600"}
                        `}
                      >
                        {p.status}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex justify-end gap-2">
                        <button className="p-2 hover:bg-blue-100 text-blue-600 rounded-lg transition-colors shadow-sm bg-white border border-blue-50">
                          <HiPencilAlt />
                        </button>
                        <button className="p-2 hover:bg-red-100 text-red-600 rounded-lg transition-colors shadow-sm bg-white border border-red-50">
                          <HiTrash />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* EMPTY STATE */}
          {filtered.length === 0 && (
            <div className="py-20 text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-slate-100 rounded-full mb-4">
                <HiSearch className="text-3xl text-slate-300" />
              </div>
              <p className="text-slate-500 font-medium">Data pasien tidak ditemukan</p>
              <button 
                onClick={() => setSearch("")}
                className="mt-2 text-blue-600 hover:underline text-sm"
              >
                Reset Pencarian
              </button>
            </div>
          )}
        </div>

        {/* FOOTER TIPS */}
        <div className="bg-blue-900 text-blue-100 p-4 rounded-2xl flex items-center gap-4">
          <div className="bg-blue-800 p-2 rounded-lg">🦷</div>
          <p className="text-sm">
            <b>Tips Dokter:</b> Pastikan mencatat riwayat alergi obat pasien sebelum memulai tindakan bedah mulut.
          </p>
        </div>

      </div>
    </div>
  );
}