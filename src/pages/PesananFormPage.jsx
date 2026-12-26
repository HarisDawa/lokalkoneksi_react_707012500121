import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { apiRequest } from "../api/client";
import { useAuth } from "../auth/AuthContext";

const ACCEPTED_FILES = ".jpg,.jpeg,.png,.gif,.webp,.pdf";
const MAX_FILE_SIZE = 5 * 1024 * 1024;

export default function PesananFormPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const isEdit = Boolean(id);

  const [kategoris, setKategoris] = useState([]);
  const [form, setForm] = useState({
    kategori_id: "",
    nama_pemesan: user?.name || "",
    lokasi_alamat: "",
    keterangan: "",
    estimasi_tarif: "75000",
    status: "Menunggu Konfirmasi",
  });
  const [foto, setFoto] = useState(null);
  const [previewUrl, setPreviewUrl] = useState("");
  const [currentFotoName, setCurrentFotoName] = useState("");
  const [removeFoto, setRemoveFoto] = useState(false);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [isNotOwner, setIsNotOwner] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    async function init() {
      try {
        const kats = await apiRequest("/kategoris");
        setKategoris(kats);
        if (isEdit) {
          const item = await apiRequest(`/pesanans/${id}`);
          if (user && Number(item.user_id) !== Number(user.id)) {
            setIsNotOwner(true);
            setError("Anda tidak memiliki hak akses untuk mengedit pesanan milik pengguna lain.");
            return;
          }
          setForm({
            kategori_id: String(item.kategori_id),
            nama_pemesan: item.nama_pemesan,
            lokasi_alamat: item.lokasi_alamat,
            keterangan: item.keterangan,
            estimasi_tarif: String(item.estimasi_tarif),
            status: item.status,
          });
          setCurrentFotoName(item.foto_name || "");
          if (item.foto_url) setPreviewUrl(item.foto_url);
        } else if (kats.length > 0) {
          setForm((prev) => ({
            ...prev,
            kategori_id: String(kats[0].id),
            estimasi_tarif: String(kats[0].tarif_mulai),
          }));
        }
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    init();
  }, [id, isEdit, user]);

  function handleFileChange(event) {
    const selected = event.target.files[0] || null;
    if (selected && selected.size > MAX_FILE_SIZE) {
      setError("Ukuran foto maksimal 5 MB.");
      event.target.value = "";
      setFoto(null);
      return;
    }
    setError("");
    setFoto(selected);
    if (selected) {
      setRemoveFoto(false);
      if (selected.type.startsWith("image/")) {
        setPreviewUrl(URL.createObjectURL(selected));
      }
    }
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setSubmitting(true);

    const fd = new FormData();
    if (isEdit) {
      fd.append("_method", "PATCH");
      fd.append("lokasi_alamat", form.lokasi_alamat);
      fd.append("keterangan", form.keterangan);
      fd.append("estimasi_tarif", form.estimasi_tarif);
      fd.append("status", form.status);
      if (!foto && removeFoto) fd.append("remove_foto", "1");
    } else {
      fd.append("kategori_id", form.kategori_id);
      fd.append("nama_pemesan", form.nama_pemesan);
      fd.append("lokasi_alamat", form.lokasi_alamat);
      fd.append("keterangan", form.keterangan);
      fd.append("estimasi_tarif", form.estimasi_tarif);
    }
    if (foto) fd.append("foto", foto);

    try {
      const res = await apiRequest(isEdit ? `/pesanans/${id}` : "/pesanans", {
        method: "POST",
        body: fd,
      });
      navigate(`/pesanans/${res.id ?? id}`);
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  if (loading) return <div className="py-16 text-center text-slate-400">Memuat form...</div>;

  return (
    <section className="max-w-xl mx-auto bg-slate-900 border border-slate-800 rounded-xl p-6 sm:p-8">
      <div className="mb-5">
        <Link to={isEdit ? `/pesanans/${id}` : "/"} className="text-sm text-slate-400 hover:text-primary-400">
          &larr; Batal &amp; Kembali
        </Link>
        <h1 className="text-2xl font-bold text-white mt-2">
          {isEdit ? `Edit Pesanan #${id}` : "Buat Pesanan Jasa Baru"}
        </h1>
        <p className="text-xs text-slate-400 mt-1">
          Mengirim multipart/form-data ke REST API Laravel {isEdit ? "(_method=PATCH)" : "(POST /api/pesanans)"}
        </p>
      </div>

      {error && (
        <div className="p-3.5 mb-5 text-sm text-red-300 rounded-lg bg-red-950/60 border border-red-800">
          <span className="font-semibold">Error:</span> {error}
        </div>
      )}

      {isNotOwner ? (
        <Link to={`/pesanans/${id}`} className="inline-block bg-primary-600 text-white px-4 py-2 rounded-lg text-sm">
          Lihat Detail Pesanan
        </Link>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          {!isEdit && (
            <>
              <div>
                <label className="block text-xs text-slate-400 mb-1">Kategori Jasa</label>
                <select
                  value={form.kategori_id}
                  onChange={(e) => setForm({ ...form, kategori_id: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-700 text-white rounded-lg px-3 py-2 text-sm"
                >
                  {kategoris.map((k) => (
                    <option key={k.id} value={k.id}>{k.nama_kategori}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs text-slate-400 mb-1">Nama Pemesan</label>
                <input
                  value={form.nama_pemesan}
                  onChange={(e) => setForm({ ...form, nama_pemesan: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-700 text-white rounded-lg px-3 py-2 text-sm"
                />
              </div>
            </>
          )}

          <div>
            <label className="block text-xs text-slate-400 mb-1">Alamat Lengkap</label>
            <input
              value={form.lokasi_alamat}
              onChange={(e) => setForm({ ...form, lokasi_alamat: e.target.value })}
              placeholder="Jl. Telekomunikasi No. 12, Sukapura, Bandung"
              className="w-full bg-slate-950 border border-slate-700 text-white rounded-lg px-3 py-2 text-sm"
            />
          </div>

          <div>
            <label className="block text-xs text-slate-400 mb-1">Detail Kebutuhan Jasa</label>
            <textarea
              rows={3}
              value={form.keterangan}
              onChange={(e) => setForm({ ...form, keterangan: e.target.value })}
              placeholder="Jelaskan kerusakan atau kebutuhan layanan Anda..."
              className="w-full bg-slate-950 border border-slate-700 text-white rounded-lg px-3 py-2 text-sm"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs text-slate-400 mb-1">Estimasi Tarif (Rp)</label>
              <input
                type="number"
                value={form.estimasi_tarif}
                onChange={(e) => setForm({ ...form, estimasi_tarif: e.target.value })}
                className="w-full bg-slate-950 border border-slate-700 text-white rounded-lg px-3 py-2 text-sm"
              />
            </div>
            {isEdit && (
              <div>
                <label className="block text-xs text-slate-400 mb-1">Status Pengerjaan</label>
                <select
                  value={form.status}
                  onChange={(e) => setForm({ ...form, status: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-700 text-white rounded-lg px-3 py-2 text-sm"
                >
                  <option value="Menunggu Konfirmasi">Menunggu Konfirmasi</option>
                  <option value="Mitra Menuju Lokasi">Mitra Menuju Lokasi</option>
                  <option value="Selesai">Selesai</option>
                </select>
              </div>
            )}
          </div>

          <div>
            <label className="block text-xs text-slate-400 mb-1">Foto Kondisi / Lokasi (Opsional, maks 5 MB)</label>
            <input type="file" accept={ACCEPTED_FILES} onChange={handleFileChange} className="w-full text-xs text-slate-300" />
            {previewUrl && !removeFoto && (
              <img src={previewUrl} alt="Pratinjau lampiran" className="mt-3 max-h-44 rounded-lg border border-slate-800" />
            )}
            {isEdit && currentFotoName && !foto && (
              <label className="mt-3 flex items-center gap-2 text-xs text-slate-300">
                <input type="checkbox" checked={removeFoto} onChange={(e) => setRemoveFoto(e.target.checked)} />
                Hapus foto saat ini ({currentFotoName})
              </label>
            )}
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full bg-primary-600 hover:bg-primary-700 text-white font-semibold py-2.5 rounded-lg text-sm disabled:opacity-50"
          >
            {submitting ? "Menyimpan..." : isEdit ? "Simpan Perubahan" : "Kirim Pesanan Jasa"}
          </button>
        </form>
      )}
    </section>
  );
}
