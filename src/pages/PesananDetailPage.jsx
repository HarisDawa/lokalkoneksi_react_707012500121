import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { apiRequest } from "../api/client";
import { useAuth } from "../auth/AuthContext";

export default function PesananDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [pesanan, setPesanan] = useState(null);
  const [loading, setLoading] = useState(true);
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    async function load() {
      try {
        const data = await apiRequest(`/pesanans/${id}`);
        setPesanan(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [id]);

  async function handleDelete() {
    if (!window.confirm("Hapus pesanan jasa ini beserta foto lampirannya?")) return;
    setError("");
    setDeleting(true);
    try {
      await apiRequest(`/pesanans/${id}`, { method: "DELETE" });
      navigate("/");
    } catch (err) {
      setError(err.message);
    } finally {
      setDeleting(false);
    }
  }

  if (loading) return <div className="py-16 text-center text-slate-400">Memuat detail pesanan...</div>;

  if (!pesanan) {
    return (
      <div className="max-w-xl mx-auto my-10 p-8 bg-slate-900 rounded-xl border border-slate-800 text-center">
        <div className="p-4 mb-4 text-sm text-red-300 rounded-lg bg-red-950/60 border border-red-800">
          {error || "Pesanan jasa tidak ditemukan"}
        </div>
        <Link to="/" className="text-primary-400 hover:underline font-medium text-sm">
          &larr; Kembali ke daftar pesanan
        </Link>
      </div>
    );
  }

  const isOwner = Boolean(user && pesanan.user_id && Number(user.id) === Number(pesanan.user_id));

  return (
    <article className="max-w-3xl mx-auto bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8">
      <div className="mb-5">
        <Link to="/" className="text-sm text-slate-400 hover:text-primary-400">
          &larr; Kembali ke Daftar Pesanan
        </Link>
      </div>

      <div className="flex flex-wrap justify-between items-start gap-3 mb-4">
        <div>
          <span className="text-xs px-2.5 py-0.5 rounded-full bg-sky-900/70 text-sky-300 font-medium">
            {pesanan.kategori?.nama_kategori}
          </span>
          <h1 className="text-2xl font-bold text-white mt-2">{pesanan.nama_pemesan}</h1>
          <p className="text-sm text-slate-400">{pesanan.lokasi_alamat}</p>
        </div>
        <div className="text-right">
          <span className="text-xs px-3 py-1 rounded-full bg-amber-900/60 text-amber-300 font-semibold">
            {pesanan.status}
          </span>
          <p className="text-lg font-bold text-emerald-400 mt-2">
            Rp {Number(pesanan.estimasi_tarif).toLocaleString("id-ID")}
          </p>
        </div>
      </div>

      {error && (
        <div className="p-3.5 mb-4 text-sm text-red-300 rounded-lg bg-red-950/60 border border-red-800">
          {error}
        </div>
      )}

      {isOwner && (
        <div className="flex gap-3 py-3 border-y border-slate-800 mb-5">
          <Link
            to={`/pesanans/${id}/edit`}
            className="px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-white text-sm font-medium"
          >
            Edit Pesanan
          </Link>
          <button
            onClick={handleDelete}
            disabled={deleting}
            className="px-4 py-2 rounded-lg bg-red-700 hover:bg-red-800 text-white text-sm font-medium disabled:opacity-50"
          >
            {deleting ? "Menghapus..." : "Hapus Pesanan"}
          </button>
        </div>
      )}

      <p className="text-slate-200 leading-relaxed mb-6">{pesanan.keterangan}</p>

      {pesanan.foto_url && (
        <section className="p-4 bg-slate-950 border border-slate-800 rounded-xl">
          <h2 className="text-sm font-semibold text-slate-300 mb-3">Lampiran Foto Kondisi / Lokasi</h2>
          <img src={pesanan.foto_url} alt={pesanan.foto_name} className="max-h-96 rounded-lg border border-slate-800 mb-3" />
          <a href={pesanan.foto_url} target="_blank" rel="noreferrer" className="text-xs text-primary-400 hover:underline">
            Buka / unduh {pesanan.foto_name}
          </a>
        </section>
      )}
    </article>
  );
}
