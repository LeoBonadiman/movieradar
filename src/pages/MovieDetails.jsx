// src/pages/MovieDetails.jsx
import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { getMovieDetails, getImage } from "../services/tmdb";

export default function MovieDetails() {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState("");

  useEffect(() => {
    (async () => {
      try {
        setLoading(true);
        setErr("");
        const data = await getMovieDetails(id);
        setMovie(data);
      } catch (error) {
        console.error("Erro ao carregar detalhes:", error);
        setErr("Não foi possível carregar os detalhes agora.");
      } finally {
        setLoading(false);
      }
    })();
  }, [id]);

  if (loading) return <div className="p-6">Carregando...</div>;
  if (err) return <div className="p-6 text-red-400">{err}</div>;
  if (!movie) return <div className="p-6">Filme não encontrado.</div>;

  return (
    <div className="max-w-5xl mx-auto p-6">
      <Link to="/" className="inline-flex items-center gap-2 text-blue-400 hover:text-blue-300">
        ← Voltar
      </Link>

      <div className="mt-6 grid gap-8 md:grid-cols-[280px_1fr]">
        {movie.poster_path ? (
          <img
            src={getImage(movie.poster_path, "w500")}
            alt={movie.title}
            className="rounded-xl w-full border border-white/10 shadow"
          />
        ) : (
          <div className="w-full aspect-[2/3] bg-slate-800/60 grid place-items-center rounded-xl border border-white/10">
            Sem imagem
          </div>
        )}

        <div className="space-y-4">
          <h1 className="text-4xl font-black tracking-tight">{movie.title}</h1>

          <div className="flex flex-wrap items-center gap-3 text-sm">
            <span className="inline-flex items-center gap-1 rounded-full bg-amber-500/20 text-amber-300 px-3 py-1 border border-amber-400/30">
              ⭐ {movie.vote_average?.toFixed?.(1) ?? "—"}
            </span>
            <span className="text-slate-300">
              Lançamento: <b className="text-slate-100">{movie.release_date || "—"}</b>
            </span>
            {movie.runtime ? (
              <span className="text-slate-300">
                Duração: <b className="text-slate-100">{movie.runtime} min</b>
              </span>
            ) : null}
          </div>

          {movie.genres?.length ? (
            <div className="flex flex-wrap gap-2">
              {movie.genres.map((g) => (
                <span
                  key={g.id}
                  className="text-xs px-2 py-1 rounded-full border border-white/10 bg-slate-800/60"
                >
                  {g.name}
                </span>
              ))}
            </div>
          ) : null}

          <p className="text-slate-200 leading-relaxed bg-slate-800/50 border border-white/10 rounded-xl p-4">
            {movie.overview || "Sem sinopse disponível."}
          </p>
        </div>
      </div>
    </div>
  );
}
