import { useEffect, useState } from "react";
import { useNavigate, useSearchParams, Link } from "react-router-dom";

export default function Navbar() {
  const [term, setTerm] = useState("");
  const navigate = useNavigate();
  const [params] = useSearchParams();

  // Preenche o input com ?q= da URL
  useEffect(() => {
    setTerm(params.get("q") || "");
  }, [params]);

  function handleSubmit(e) {
    e.preventDefault();
    const next = new URLSearchParams(params);
    if (term.trim()) {
      next.set("q", term.trim());
      next.set("page", "1");
    } else {
      next.delete("q");
      next.delete("page");
    }
    navigate(`/?${next.toString()}`);
  }

  return (
    <header className="sticky top-0 z-20 border-b border-white/10 backdrop-blur bg-slate-900/70">
      <nav className="max-w-6xl mx-auto px-6 py-4 flex items-center gap-4">
        <Link to="/" className="text-2xl font-black tracking-tight">
          <span className="text-amber-400">Movie</span>Radar
        </Link>
        <form onSubmit={handleSubmit} className="ml-auto flex w-full max-w-md">
          <input
            value={term}
            onChange={(e) => setTerm(e.target.value)}
            placeholder="Buscar filmes..."
            className="flex-1 rounded-l-md px-3 py-2 text-slate-900 outline-none focus:ring-2 focus:ring-amber-500"
          />
          <button className="rounded-r-md px-4 py-2 bg-amber-500 hover:bg-amber-400 text-slate-900 font-semibold">
            Buscar
          </button>
        </form>
      </nav>
    </header>
  );
}
