import { Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar";
import KategorisPage from "./pages/KategorisPage";
import LoginPage from "./pages/LoginPage";
import NotFoundPage from "./pages/NotFoundPage";
import PesananDetailPage from "./pages/PesananDetailPage";
import PesananFormPage from "./pages/PesananFormPage";
import PesanansPage from "./pages/PesanansPage";
import RegisterPage from "./pages/RegisterPage";
import ProtectedRoute from "./routes/ProtectedRoute";

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-slate-950 text-slate-100">
      <Navbar />
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 py-8">
        <Routes>
          <Route path="/" element={<PesanansPage />} />
          <Route path="/kategoris" element={<KategorisPage />} />
          <Route path="/pesanans/:id" element={<PesananDetailPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route element={<ProtectedRoute />}>
            <Route path="/pesanans/new" element={<PesananFormPage />} />
            <Route path="/pesanans/:id/edit" element={<PesananFormPage />} />
          </Route>
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
    </div>
  );
}
