import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { apiRequest } from "../api/client";
import { useAuth } from "../auth/AuthContext";

export default function LoginPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useAuth();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  function handleChange(event) {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      const data = await apiRequest("/auth/login", {
        method: "POST",
        body: JSON.stringify(form),
      });
      login(data.access_token, data.user);
      navigate(location.state?.from || "/", { replace: true });
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section className="max-w-md mx-auto my-8 p-6 sm:p-8 bg-slate-900 border border-slate-800 rounded-xl">
      <div className="text-center mb-6">
        <h1 className="text-2xl font-bold text-white">Login ke Akun Anda</h1>
        <p className="mt-1 text-sm text-slate-400">Masuk untuk memesan dan mengelola layanan jasa LokalKoneksi.</p>
      </div>

      {location.state?.message && (
        <div className="p-3.5 mb-4 text-sm text-emerald-300 rounded-lg bg-emerald-950/60 border border-emerald-800">
          {location.state.message}
        </div>
      )}

      {error && (
        <div className="p-3.5 mb-4 text-sm text-red-300 rounded-lg bg-red-950/60 border border-red-800">
          <span className="font-semibold">Error:</span> {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="email" className="block mb-1.5 text-xs font-medium text-slate-300">
            Alamat Email
          </label>
          <input
            id="email"
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="nama@email.com"
            className="w-full bg-slate-950 border border-slate-700 text-white text-sm rounded-lg px-3 py-2.5"
            required
          />
        </div>
        <div>
          <label htmlFor="password" className="block mb-1.5 text-xs font-medium text-slate-300">
            Kata Sandi
          </label>
          <input
            id="password"
            type="password"
            name="password"
            value={form.password}
            onChange={handleChange}
            placeholder="********"
            minLength={8}
            className="w-full bg-slate-950 border border-slate-700 text-white text-sm rounded-lg px-3 py-2.5"
            required
          />
        </div>
        <button
          type="submit"
          disabled={submitting}
          className="w-full text-white bg-primary-600 hover:bg-primary-700 font-semibold rounded-lg text-sm py-2.5 disabled:opacity-50"
        >
          {submitting ? "Memeriksa kredensial..." : "Masuk sekarang"}
        </button>
      </form>

      <p className="mt-5 text-sm text-center text-slate-400">
        Belum memiliki akun?{" "}
        <Link to="/register" className="font-medium text-primary-400 hover:underline">
          Daftar di sini
        </Link>
      </p>
    </section>
  );
}
