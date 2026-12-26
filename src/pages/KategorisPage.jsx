import { useEffect, useState } from "react";
import { apiRequest } from "../api/client";
import { useAuth } from "../auth/AuthContext";

export default function KategorisPage() {
  const { token } = useAuth();
  const [kategoris, setKategoris] = useState([]);
  const [form, setForm] = useState({
    nama_kategori: "",
    deskripsi: "",
    tingkat_prioritas: "Sedang",
    tarif_mulai: "50000",
  });
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  async function loadKategoris() {
    try {
      const data = await apiRequest("/kategoris");
      setKategoris(data);
    } catch (err) {
      setError(err.message);
    }
  }

  useEffect(() => {
    loadKategoris();
  }, []);

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setNotice("");
    try {
      await apiRequest("/kategoris", {
        method: "POST",
        body: JSON.stringify({
          ...form,
          tarif_mulai: Number(form.tarif_mulai),
        }),
      });
      setNotice("Kategori jasa baru berhasil ditambahkan!");
      setForm({ nama_kategori: "", deskripsi: "", tingkat_prioritas: "Sedang", tarif_mulai: "50000" });
      await loadKategoris();
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <section className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Master Kategori Layanan Jasa Mitra</h1>
        <p className="text-sm text-slate-400 mt-1">
          Tabel master berelasi One-to-Many dengan tabel pesanan_jasa (GET /api/kategoris).
        </p>
      </div>

      {error && (
        <div className="p-3.5 rounded-lg bg-red-950/70 border border-red-800 text-red-300 text-sm">
          Error: {error}
        </div>
      )}
      {notice && (
        <div className="p-3.5 rounded-lg bg-emerald-950/70 border border-emerald-800 text-emerald-300 text-sm">
          {notice}
        </div>
      )}

      {token && (
        <form onSubmit={handleSubmit} className="bg-slate-900 border border-slate-800 rounded-xl p-5 grid gap-4 md:grid-cols-4 items-end">
          <div>
            <label className="block text-xs text-slate-400 mb-1">Nama Kategori</label>
            <input
              value={form.nama_kategori}
              onChange={(e) => setForm({ ...form, nama_kategori: e.target.value })}
              placeholder="Misal: Tukang Kebun"
              className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white"
              required
            />
          </div>
          <div>
            <label className="block text-xs text-slate-400 mb-1">Deskripsi</label>
            <input
              value={form.deskripsi}
              onChange={(e) => setForm({ ...form, deskripsi: e.target.value })}
              placeholder="Ringkasan layanan..."
              className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white"
            />
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="block text-xs text-slate-400 mb-1">Prioritas</label>
              <select
                value={form.tingkat_prioritas}
                onChange={(e) => setForm({ ...form, tingkat_prioritas: e.target.value })}
                className="w-full bg-slate-950 border border-slate-700 rounded-lg px-2 py-2 text-sm text-white"
              >
                <option value="Rendah">Rendah</option>
                <option value="Sedang">Sedang</option>
                <option value="Tinggi">Tinggi</option>
                <option value="Kritis">Kritis</option>
              </select>
            </div>
            <div>
              <label className="block text-xs text-slate-400 mb-1">Tarif Mulai</label>
              <input
                type="number"
                value={form.tarif_mulai}
                onChange={(e) => setForm({ ...form, tarif_mulai: e.target.value })}
                className="w-full bg-slate-950 border border-slate-700 rounded-lg px-2 py-2 text-sm text-white"
              />
            </div>
          </div>
          <button type="submit" className="bg-primary-600 hover:bg-primary-700 text-white py-2 px-4 rounded-lg text-sm font-semibold">
            + Tambah Kategori
          </button>
        </form>
      )}

      <div className="grid gap-4 md:grid-cols-3">
        {kategoris.map((k) => (
          <div key={k.id} className="bg-slate-900 border border-slate-800 rounded-xl p-5">
            <div className="flex justify-between items-start gap-2">
              <h2 className="font-bold text-lg text-white">{k.nama_kategori}</h2>
              <span className="text-xs px-2 py-0.5 rounded-full bg-sky-900/70 text-sky-300">{k.tingkat_prioritas}</span>
            </div>
            <p className="text-sm text-slate-400 mt-2">{k.deskripsi}</p>
            <p className="text-sm font-semibold text-emerald-400 mt-3">
              Mulai Rp {Number(k.tarif_mulai).toLocaleString("id-ID")}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
