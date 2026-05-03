import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { 
  HiUser, 
  HiPhone, 
  HiLocationMarker, 
  HiCalendar, 
  HiArrowLeft,
  HiExclamationCircle
} from "react-icons/hi";

export default function AddPatients() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    gender: "",
    age: "",
    phone: "",
    address: "",
    status: "Aktif",
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
    // Hapus error saat user mulai mengetik
    if (error) setError("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Validasi sederhana
    if (!form.name || !form.gender || !form.age) {
      setError("Nama, jenis kelamin, dan umur wajib diisi!");
      return;
    }

    console.log("DATA PASIEN:", form);

    // Simulasi simpan → nanti bisa ganti ke API
    alert("Data pasien berhasil ditambahkan!");

    navigate("/patients");
  };

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-8 font-sans">
      <div className="max-w-3xl mx-auto space-y-6">
        
        {/* BACK BUTTON */}
        <button 
          onClick={() => navigate("/patients")}
          className="flex items-center gap-2 text-slate-500 hover:text-blue-600 font-semibold text-sm transition-colors w-fit"
        >
          <HiArrowLeft className="text-lg" />
          Kembali ke Daftar Pasien
        </button>

        {/* MAIN CARD */}
        <div className="bg-white rounded-[2rem] shadow-xl shadow-slate-200/50 border border-slate-100 overflow-hidden">
          
          {/* HEADER */}
          <div className="px-8 pt-8 pb-6 border-b border-slate-100">
            <h1 className="text-2xl font-bold text-slate-900">Registrasi Pasien Baru</h1>
            <p className="text-sm text-slate-500 mt-1">
              Lengkapi formulir di bawah ini untuk menambahkan data rekam medis pasien.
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
                
                {/* Nama Lengkap (Full Width) */}
                <div className="md:col-span-2">
                  <label className="block text-sm font-bold text-slate-700 mb-2">
                    Nama Lengkap <span className="text-rose-500">*</span>
                  </label>
                  <div className="relative">
                    <HiUser className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 text-lg" />
                    <input
                      type="text"
                      name="name"
                      placeholder="Masukkan nama lengkap pasien"
                      value={form.name}
                      onChange={handleChange}
                      className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-4 focus:ring-blue-100 focus:border-blue-400 transition-all text-sm text-slate-700"
                    />
                  </div>
                </div>

                {/* Gender */}
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">
                    Jenis Kelamin <span className="text-rose-500">*</span>
                  </label>
                  <select
                    name="gender"
                    value={form.gender}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-4 focus:ring-blue-100 focus:border-blue-400 transition-all text-sm text-slate-700 appearance-none"
                  >
                    <option value="" disabled>Pilih jenis kelamin</option>
                    <option value="Laki-laki">Laki-laki</option>
                    <option value="Perempuan">Perempuan</option>
                  </select>
                </div>

                {/* Umur */}
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">
                    Umur (Tahun) <span className="text-rose-500">*</span>
                  </label>
                  <div className="relative">
                    <HiCalendar className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 text-lg" />
                    <input
                      type="number"
                      name="age"
                      placeholder="Contoh: 25"
                      min="0"
                      value={form.age}
                      onChange={handleChange}
                      className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-4 focus:ring-blue-100 focus:border-blue-400 transition-all text-sm text-slate-700"
                    />
                  </div>
                </div>

                {/* No HP */}
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">Nomor HP</label>
                  <div className="relative">
                    <HiPhone className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 text-lg" />
                    <input
                      type="text"
                      name="phone"
                      placeholder="Contoh: 08123456789"
                      value={form.phone}
                      onChange={handleChange}
                      className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-4 focus:ring-blue-100 focus:border-blue-400 transition-all text-sm text-slate-700"
                    />
                  </div>
                </div>

                {/* Status */}
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">Status Pasien</label>
                  <select
                    name="status"
                    value={form.status}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-4 focus:ring-blue-100 focus:border-blue-400 transition-all text-sm text-slate-700 appearance-none"
                  >
                    <option value="Aktif">Aktif (Dalam Perawatan)</option>
                    <option value="Nonaktif">Nonaktif</option>
                  </select>
                </div>

                {/* Alamat (Full Width) */}
                <div className="md:col-span-2">
                  <label className="block text-sm font-bold text-slate-700 mb-2">Alamat Domisili</label>
                  <div className="relative">
                    <HiLocationMarker className="absolute left-4 top-4 text-slate-400 text-lg" />
                    <textarea
                      name="address"
                      rows="3"
                      placeholder="Masukkan alamat lengkap pasien..."
                      value={form.address}
                      onChange={handleChange}
                      className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-4 focus:ring-blue-100 focus:border-blue-400 transition-all text-sm text-slate-700 resize-none"
                    />
                  </div>
                </div>
              </div>

              {/* ACTION BUTTONS */}
              <div className="flex flex-col-reverse sm:flex-row gap-3 pt-6 border-t border-slate-100 mt-8">
                <button
                  type="button"
                  onClick={() => navigate("/patients")}
                  className="w-full sm:w-auto px-6 py-3 rounded-xl font-bold text-slate-600 bg-slate-50 border border-slate-200 hover:bg-slate-100 hover:text-slate-900 transition-colors"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="w-full sm:w-auto px-8 py-3 rounded-xl font-bold text-white bg-blue-600 hover:bg-blue-700 shadow-lg shadow-blue-200 transition-all active:scale-95"
                >
                  Simpan Data Pasien
                </button>
              </div>

            </form>
          </div>
        </div>
      </div>
    </div>
  );
}