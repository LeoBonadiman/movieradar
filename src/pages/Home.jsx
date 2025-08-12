// src/pages/Home.jsx
import { useEffect, useState } from "react";
import { useSearchParams, Link } from "react-router-dom";
import { searchMovies } from "../services/tmdb";
import MovieCard from "../components/MovieCard";
import SkeletonCard from "../components/SkeletonCard";

export default function Home() {
  const [params, setParams] = useSearchParams();
  const q = params.get("q") || "";
  const page = Number(params.get("page") || 1);

  const [loading, setLoading] = useState(false);
  const [movies, setMovies] = useState([]);
  const [totalPages, setTotalPages] = useState(1);
  const [error, setError] = useState("");

  async function fetchData(query, p = 1) {
    if (!query) {
      setMovies([]);
      setTotalPages(1);
      return;
    }
    setLoading(true);
    setError("");
    try {
      const data = await searchMovies(query, p);
      setMovies(data.results || []);
      setTotalPages(data.total_pages || 1);
    } catch {
      setError("Não foi possível buscar filmes agora.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchData(q, page);
  }, [q, page]);

  function goTo(p) {
    const next = new URLSearchParams(params);
    next.set("page", String(p));
    setParams(next);
  }

  return (
    <div>
      {!q && (
        <p className="text-slate-300">
          Digite um termo na barra de busca acima para começar.
        </p>
      )}
      {error && <p className="text-red-400 mb-4">{error}</p>}

      {/* Skeleton enquanto carrega */}
      {loading && (
        <ul className="grid gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {Array.from({ length: 8 }).map((_, i) => (
            <li key={i}>
              <SkeletonCard />
            </li>
          ))}
        </ul>
      )}

      {/* Resultados */}
      {!loading && movies.length > 0 && (
        <>
          <ul className="grid gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {movies.map((m) => (
              <li key={m.id}>
                <Link
                  to={`/movie/${m.id}`}
                  className="block hover:scale-[1.02] transition-transform"
                >
                  <MovieCard movie={m} />
                </Link>
              </li>
            ))}
          </ul>

          {/* Paginação */}
          <div className="flex items-center justify-center gap-2 mt-6">
            <button
              disabled={page <= 1}
              onClick={() => goTo(page - 1)}
              className="px-3 py-1 rounded border border-white/10 hover:border-amber-400/60 disabled:opacity-50"
            >
              ◀ Anterior
            </button>
            <span className="text-slate-300">
              Página {page} de {totalPages}
            </span>
            <button
              disabled={page >= totalPages}
              onClick={() => goTo(page + 1)}
              className="px-3 py-1 rounded border border-white/10 hover:border-amber-400/60 disabled:opacity-50"
            >
              Próxima ▶
            </button>
          </div>
        </>
      )}

      {!loading && q && movies.length === 0 && (
        <p className="text-slate-300">Nenhum filme encontrado.</p>
      )}
    </div>
  );
}
