import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { apiRequest } from "../api/client";
import { useAuth } from "../auth/AuthContext";

export default function PesanansPage() {
  const { token } = useAuth();
  const [pesanans, setPesanans] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function load() {
      try {
        const data = await apiRequest("/pesanans");
        setPesanans(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  return (
    <section>
      <div className="flex flex-wrap justify-between items-center gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-white">Layanan Jasa Tetangga &amp; Mitra Keliling</h1>
          <p className="text-sm text-slate-400 mt-1">
            Daftar pesanan jasa disajikan dari REST API Laravel (GET /api/pesanans).
          </p>
        </div>
        {token && (
          <Link
            to="/pesanans/new"
            className="bg-primary-600 hover:bg-primary-700 text-white text-sm font-medium px-4 py-2 rounded-lg"
          >
            + Buat Pesanan Jasa
          </Link>
        )}
      </div>

      {error && (
        <div className="mb-4 p-3.5 rounded-lg bg-red-950/70 border border-red-800 text-red-300 text-sm">
          Error: {error}
        </div>
      )}

      {loading ? (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3].map((n) => (
            <div key={n} className="h-72 bg-slate-900 border border-slate-800 rounded-xl animate-pulse" />
          ))}
        </div>
      ) : pesanans.length === 0 ? (
        <div className="text-center py-14 bg-slate-900 border border-slate-800 rounded-xl text-slate-400">
          Belum ada pesanan jasa tercatat.
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {pesanans.map((p) => (
            <article key={p.id} className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden flex flex-col">
              {p.foto_url ? (
                <img src={p.foto_url} alt={p.nama_pemesan} className="w-full h-44 object-cover" />
              ) : (
                <div className="w-full h-44 bg-slate-800 flex items-center justify-center text-slate-500 text-sm">
                  Tanpa Foto Lampiran
                </div>
              )}
              <div className="p-4 flex-1 flex flex-col">
                <div className="flex justify-between items-start gap-2">
                  <span className="text-xs px-2.5 py-0.5 rounded-full bg-sky-900/70 text-sky-300 font-medium">
                    {p.kategori?.nama_kategori || "Jasa Mitra"}
                  </span>
                  <span className="text-xs px-2.5 py-0.5 rounded-full bg-amber-900/60 text-amber-300 font-medium">
                    {p.status}
                  </span>
                </div>
                <h2 className="font-bold text-lg text-white mt-2">{p.nama_pemesan}</h2>
                <p className="text-xs text-slate-400 mt-0.5">{p.lokasi_alamat}</p>
                <p className="text-sm text-slate-300 mt-2 flex-1 line-clamp-2">{p.keterangan}</p>
                <div className="flex justify-between items-center mt-4 pt-3 border-t border-slate-800 text-xs">
                  <span className="font-semibold text-emerald-400">
                    Rp {Number(p.estimasi_tarif).toLocaleString("id-ID")}
                  </span>
                  <Link to={`/pesanans/${p.id}`} className="text-primary-400 hover:underline font-medium">
                    Lihat Detail &rarr;
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
