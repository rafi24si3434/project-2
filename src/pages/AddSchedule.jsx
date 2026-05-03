import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function AddSchedule() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    patient: "",
    date: "",
    time: "",
    doctor: "",
    status: "Menunggu",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.patient || !form.date || !form.time) {
      alert("Data wajib diisi");
      return;
    }

    console.log("DATA JADWAL:", form);
    alert("Jadwal berhasil ditambahkan");

    navigate("/schedule");
  };

  return (
    <div className="max-w-xl mx-auto bg-white p-6 rounded-xl shadow border">

      <h1 className="text-lg font-semibold mb-4">Tambah Jadwal</h1>

      <form onSubmit={handleSubmit} className="space-y-4">

        <input
          name="patient"
          placeholder="Nama Pasien"
          value={form.patient}
          onChange={handleChange}
          className="w-full border px-3 py-2 rounded-lg"
        />

        <input
          type="date"
          name="date"
          value={form.date}
          onChange={handleChange}
          className="w-full border px-3 py-2 rounded-lg"
        />

        <input
          type="time"
          name="time"
          value={form.time}
          onChange={handleChange}
          className="w-full border px-3 py-2 rounded-lg"
        />

        <input
          name="doctor"
          placeholder="Nama Dokter"
          value={form.doctor}
          onChange={handleChange}
          className="w-full border px-3 py-2 rounded-lg"
        />

        <select
          name="status"
          value={form.status}
          onChange={handleChange}
          className="w-full border px-3 py-2 rounded-lg"
        >
          <option>Menunggu</option>
          <option>Selesai</option>
          <option>Dibatalkan</option>
        </select>

        <div className="flex gap-2 pt-2">
          <button className="bg-blue-600 text-white px-4 py-2 rounded-lg">
            Simpan
          </button>
          <button
            type="button"
            onClick={() => navigate("/schedule")}
            className="border px-4 py-2 rounded-lg"
          >
            Batal
          </button>
        </div>

      </form>
    </div>
  );
}