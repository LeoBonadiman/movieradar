import { getImage } from "../services/tmdb";

export default function MovieCard({ movie }) {
  const img = getImage(movie.poster_path);
  return (
    <div className="group relative rounded-xl overflow-hidden border border-white/10 bg-slate-800/40 hover:bg-slate-800/60 transition shadow-sm">
      {img ? (
        <img src={img} alt={movie.title} className="w-full aspect-[2/3] object-cover" />
      ) : (
        <div className="w-full aspect-[2/3] grid place-items-center text-slate-400">Sem imagem</div>
      )}

      {/* Fade + título */}
      <div className="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-slate-900/90 to-transparent">
        <h3 className="font-semibold leading-tight line-clamp-2">{movie.title}</h3>
        <p className="text-xs text-slate-300/90">
          ⭐ {movie.vote_average?.toFixed?.(1) ?? "—"} • {movie.release_date || "—"}
        </p>
      </div>

      {/* Hover glow */}
      <span className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-white/10 group-hover:ring-amber-400/40 transition"></span>
    </div>
  );
}
