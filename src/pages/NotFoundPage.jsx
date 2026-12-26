import { Link } from "react-router-dom";

export default function NotFoundPage() {
  return (
    <section className="bg-slate-900 rounded-xl max-w-2xl mx-auto my-12 p-8 text-center border border-slate-800">
      <h1 className="mb-4 text-7xl font-extrabold text-primary-500">404</h1>
      <p className="mb-3 text-2xl font-bold text-white">Halaman Tidak Ditemukan</p>
      <p className="mb-8 text-slate-400">
        Maaf, rute halaman frontend yang Anda tuju tidak tersedia atau telah dipindahkan.
      </p>
      <Link
        to="/"
        className="inline-flex text-white bg-primary-600 hover:bg-primary-700 font-medium rounded-lg text-sm px-5 py-2.5"
      >
        Kembali ke Beranda
      </Link>
    </section>
  );
}
