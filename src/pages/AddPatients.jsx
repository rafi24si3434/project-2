import { useState } from "react";
import { useNavigate } from "react-router-dom";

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
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // validasi sederhana
    if (!form.name || !form.gender || !form.age) {
      setError("Nama, gender, dan umur wajib diisi");
      return;
    }

    console.log("DATA PASIEN:", form);

    // simulasi simpan → nanti bisa ganti ke API
    alert("Pasien berhasil ditambahkan");

    navigate("/patients");
  };

  return (
    <div className="max-w-2xl mx-auto bg-white p-6 rounded-xl shadow border">
      
      {/* HEADER */}
      <div className="mb-5">
        <h1 className="text-xl font-semibold text-gray-800">
          Tambah Pasien
        </h1>
        <p className="text-sm text-gray-400">
          Isi data pasien dengan lengkap
        </p>
      </div>

      {/* ERROR */}
      {error && (
        <div className="mb-4 text-sm text-red-600 bg-red-100 px-3 py-2 rounded">
          {error}
        </div>
      )}

      {/* FORM */}
      <form onSubmit={handleSubmit} className="space-y-4">

        {/* Nama */}
        <div>
          <label className="text-sm text-gray-600">Nama</label>
          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            className="w-full mt-1 px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
          />
        </div>

        {/* Gender */}
        <div>
          <label className="text-sm text-gray-600">Jenis Kelamin</label>
          <select
            name="gender"
            value={form.gender}
            onChange={handleChange}
            className="w-full mt-1 px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
          >
            <option value="">Pilih</option>
            <option value="Laki-laki">Laki-laki</option>
            <option value="Perempuan">Perempuan</option>
          </select>
        </div>

        {/* Umur */}
        <div>
          <label className="text-sm text-gray-600">Umur</label>
          <input
            type="number"
            name="age"
            value={form.age}
            onChange={handleChange}
            className="w-full mt-1 px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
          />
        </div>

        {/* No HP */}
        <div>
          <label className="text-sm text-gray-600">No HP</label>
          <input
            type="text"
            name="phone"
            value={form.phone}
            onChange={handleChange}
            className="w-full mt-1 px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
          />
        </div>

        {/* Alamat */}
        <div>
          <label className="text-sm text-gray-600">Alamat</label>
          <textarea
            name="address"
            value={form.address}
            onChange={handleChange}
            className="w-full mt-1 px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
          />
        </div>

        {/* Status */}
        <div>
          <label className="text-sm text-gray-600">Status</label>
          <select
            name="status"
            value={form.status}
            onChange={handleChange}
            className="w-full mt-1 px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
          >
            <option value="Aktif">Aktif</option>
            <option value="Nonaktif">Nonaktif</option>
          </select>
        </div>

        {/* BUTTON */}
        <div className="flex gap-3 pt-4">
          <button
            type="submit"
            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
          >
            Simpan
          </button>

          <button
            type="button"
            onClick={() => navigate("/patients")}
            className="px-4 py-2 rounded-lg border hover:bg-gray-100"
          >
            Batal
          </button>
        </div>

      </form>
    </div>
  );
}