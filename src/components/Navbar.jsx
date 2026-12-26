import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../auth/AuthContext";

export default function Navbar() {
  const { token, user, logout } = useAuth();
  const navigate = useNavigate();

  async function handleLogout() {
    await logout();
    navigate("/login");
  }

  return (
    <header className="sticky top-0 z-50 bg-slate-900 border-b border-slate-800 px-6 py-3.5">
      <div className="max-w-6xl mx-auto flex flex-wrap justify-between items-center gap-3">
        <Link to="/" className="text-xl font-bold text-white flex items-center gap-2">
          <span>
            Lokal<span className="text-sky-400">Koneksi</span>
          </span>
          <span className="text-xs font-medium text-emerald-400 bg-emerald-950/60 border border-emerald-800/60 px-2 py-0.5 rounded">
            Laravel API
          </span>
        </Link>

        <nav className="flex items-center gap-2 text-sm">
          <Link to="/" className="px-3 py-1.5 rounded-lg text-slate-300 hover:bg-slate-800">
            Pesanan Jasa
          </Link>
          <Link to="/kategoris" className="px-3 py-1.5 rounded-lg text-slate-300 hover:bg-slate-800">
            Kategori Jasa
          </Link>
          {token ? (
            <>
              <Link
                to="/pesanans/new"
                className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-medium"
              >
                + Pesan Jasa
              </Link>
              {user?.name && <span className="text-slate-400 ml-2 hidden sm:inline">Halo, {user.name}</span>}
              <button
                onClick={handleLogout}
                className="border border-slate-700 px-3 py-1.5 rounded-lg text-slate-200 hover:bg-slate-800 ml-1"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="px-3 py-1.5 rounded-lg text-slate-200 hover:bg-slate-800 ml-1">
                Log in
              </Link>
              <Link to="/register" className="px-3.5 py-1.5 rounded-lg bg-primary-600 hover:bg-primary-700 text-white font-medium">
                Register
              </Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
