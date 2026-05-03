import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { 
  HiUser, 
  HiCalendar, 
  HiClock, 
  HiIdentification, 
  HiClipboardList,
  HiArrowLeft,
  HiExclamationCircle
} from "react-icons/hi";

export default function AddSchedule() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    patient: "",
    date: "",
    time: "",
    doctor: "",
    status: "Menunggu",
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    // Hapus error saat user mulai mengetik
    if (error) setError("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Validasi UI yang lebih rapi dibanding alert()
    if (!form.patient || !form.date || !form.time || !form.doctor) {
      setError("Nama pasien, tanggal, waktu, dan dokter wajib diisi!");
      return;
    }

    console.log("DATA JADWAL:", form);
    alert("Jadwal berhasil ditambahkan!");

    navigate("/schedule");
  };

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-8 font-sans">
      <div className="max-w-3xl mx-auto space-y-6">
        
        {/* BACK BUTTON */}
        <button 
          onClick={() => navigate("/schedule")}
          className="flex items-center gap-2 text-slate-500 hover:text-blue-600 font-semibold text-sm transition-colors w-fit"
        >
          <HiArrowLeft className="text-lg" />
          Kembali ke Daftar Jadwal
        </button>

        {/* MAIN CARD */}
        <div className="bg-white rounded-[2rem] shadow-xl shadow-slate-200/50 border border-slate-100 overflow-hidden">
          
          {/* HEADER */}
          <div className="px-8 pt-8 pb-6 border-b border-slate-100">
            <h1 className="text-2xl font-bold text-slate-900">Buat Jadwal Baru</h1>
            <p className="text-sm text-slate-500 mt-1">
              Atur jadwal pertemuan pasien dengan dokter gigi yang bertugas.
            </p>
          </div>

          <div className="p-8">
            {/* ERROR BANNER */}
            {error && (
              <div className="mb-6 flex items-center gap-3 bg-rose-50 text-rose-600 px-4 py-3 rounded-xl border border-rose-100 text-sm font-medium animate-in fade-in slide-in-from-top-2">
                <HiExclamationCircle className="text-lg shrink-0" />
                {error}
              </div>
            )}

            {/* FORM */}
            <form onSubmit={handleSubmit} className="space-y-6">
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                
                {/* Nama Pasien (Full Width) */}
                <div className="md:col-span-2">
                  <label className="block text-sm font-bold text-slate-700 mb-2">
                    Nama Pasien <span className="text-rose-500">*</span>
                  </label>
                  <div className="relative">
                    <HiUser className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 text-lg" />
                    <input
                      type="text"
                      name="patient"
                      placeholder="Masukkan nama pasien"
                      value={form.patient}
                      onChange={handleChange}
                      className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-4 focus:ring-blue-100 focus:border-blue-400 transition-all text-sm text-slate-700"
                    />
                  </div>
                </div>

                {/* Tanggal */}
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">
                    Tanggal <span className="text-rose-500">*</span>
                  </label>
                  <div className="relative">
                    <HiCalendar className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 text-lg" />
                    <input
                      type="date"
                      name="date"
                      value={form.date}
                      onChange={handleChange}
                      className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-4 focus:ring-blue-100 focus:border-blue-400 transition-all text-sm text-slate-700"
                    />
                  </div>
                </div>

                {/* Waktu */}
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">
                    Waktu <span className="text-rose-500">*</span>
                  </label>
                  <div className="relative">
                    <HiClock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 text-lg" />
                    <input
                      type="time"
                      name="time"
                      value={form.time}
                      onChange={handleChange}
                      className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-4 focus:ring-blue-100 focus:border-blue-400 transition-all text-sm text-slate-700"
                    />
                  </div>
                </div>

                {/* Nama Dokter */}
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">
                    Dokter Gigi Bertugas <span className="text-rose-500">*</span>
                  </label>
                  <div className="relative">
                    <HiIdentification className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 text-lg" />
                    <input
                      type="text"
                      name="doctor"
                      placeholder="Contoh: drg. Budi Santoso"
                      value={form.doctor}
                      onChange={handleChange}
                      className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-4 focus:ring-blue-100 focus:border-blue-400 transition-all text-sm text-slate-700"
                    />
                  </div>
                </div>

                {/* Status */}
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">Status Jadwal</label>
                  <div className="relative">
                    <HiClipboardList className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 text-lg pointer-events-none" />
                    <select
                      name="status"
                      value={form.status}
                      onChange={handleChange}
                      className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-4 focus:ring-blue-100 focus:border-blue-400 transition-all text-sm text-slate-700 appearance-none"
                    >
                      <option value="Menunggu">Menunggu</option>
                      <option value="Selesai">Selesai</option>
                      <option value="Dibatalkan">Dibatalkan</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* ACTION BUTTONS */}
              <div className="flex flex-col-reverse sm:flex-row gap-3 pt-6 border-t border-slate-100 mt-8">
                <button
                  type="button"
                  onClick={() => navigate("/schedule")}
                  className="w-full sm:w-auto px-6 py-3 rounded-xl font-bold text-slate-600 bg-slate-50 border border-slate-200 hover:bg-slate-100 hover:text-slate-900 transition-colors"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="w-full sm:w-auto px-8 py-3 rounded-xl font-bold text-white bg-blue-600 hover:bg-blue-700 shadow-lg shadow-blue-200 transition-all active:scale-95"
                >
                  Simpan Jadwal
                </button>
              </div>

            </form>
          </div>
        </div>
      </div>
    </div>
  );
}