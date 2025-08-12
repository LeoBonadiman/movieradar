const BASE = "https://api.themoviedb.org/3";

function withKey(params = {}) {
  const apiKey = import.meta.env.VITE_TMDB_API_KEY;
  return new URLSearchParams({ api_key: apiKey, language: "pt-BR", include_adult: "false", ...params });
}

export async function searchMovies(query, page = 1) {
  if (!query) return { results: [], page: 1, total_pages: 1, total_results: 0 };
  const qs = withKey({ query, page });
  const res = await fetch(`${BASE}/search/movie?${qs.toString()}`);
  if (!res.ok) throw new Error("Falha ao buscar filmes");
  return res.json(); // { page, results, total_pages, total_results }
}

export async function getMovieDetails(id) {
  const qs = withKey();
  const res = await fetch(`${BASE}/movie/${id}?${qs.toString()}`);
  if (!res.ok) throw new Error("Filme não encontrado");
  return res.json();
}

export function getImage(path, size = "w342") {
  return path ? `https://image.tmdb.org/t/p/${size}${path}` : null;
}
