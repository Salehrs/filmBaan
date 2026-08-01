import { hasCredentials, getAuthHeaders, getApiKeyQuery, TMDB_LANGUAGE } from "./tmdb-config";
import type {
  CastMember,
  GenreResponse,
  MediaType,
  MovieDetail,
  MovieResult,
  Paginated,
  WatchProviders,
} from "./types";

const BASE = "https://api.themoviedb.org/3";

export class TmdbError extends Error {
  constructor(
    message: string,
    public status: number
  ) {
    super(message);
    this.name = "TmdbError";
  }
}

const PROXY_URL = process.env.HTTPS_PROXY || process.env.HTTP_PROXY || process.env.ALL_PROXY || "";

let proxyAgent: unknown | null = undefined;

async function getProxyDispatcher() {
  if (proxyAgent !== undefined) return proxyAgent;
  if (!PROXY_URL) {
    proxyAgent = null;
    return null;
  }
  try {
    const { ProxyAgent } = await import("undici");
    proxyAgent = new ProxyAgent(PROXY_URL);
    return proxyAgent;
  } catch {
    proxyAgent = null;
    return null;
  }
}

async function tmdbFetch<T>(path: string, init?: RequestInit, langOverride?: string): Promise<T> {
  if (!hasCredentials()) {
    throw new TmdbError("CREDENTIALS_MISSING", 0);
  }
  const sep = path.includes("?") ? "&" : "?";
  const lang = langOverride || TMDB_LANGUAGE;
  const url = `${BASE}${path}${sep}language=${lang}${getApiKeyQuery()}`;
  const dispatcher = await getProxyDispatcher();
  const headers: Record<string, string> = {
    ...getAuthHeaders() as Record<string, string>,
    ...(init?.headers as Record<string, string>),
  };

  let res: globalThis.Response;
  if (dispatcher) {
    const { fetch: undiciFetch } = await import("undici");
    const undiciRes = await undiciFetch(url, { headers, dispatcher: dispatcher as never });
    const body = await undiciRes.arrayBuffer();
    res = new Response(body, {
      status: undiciRes.status,
      statusText: undiciRes.statusText,
      headers: Object.fromEntries(undiciRes.headers.entries()),
    });
  } else {
    res = await fetch(url, { headers });
  }

  if (!res.ok) {
    throw new TmdbError(`TMDB request failed (${res.status})`, res.status);
  }
  return res.json() as Promise<T>;
}

// ---------- Image helpers ----------
export function posterUrl(path?: string | null, size = "w500"): string | null {
  return path ? `https://image.tmdb.org/t/p/${size}${path}` : null;
}
export function backdropUrl(path?: string | null, size = "w1280"): string | null {
  return path ? `https://image.tmdb.org/t/p/${size}${path}` : null;
}
export function profileUrl(path?: string | null, size = "w185"): string | null {
  return path ? `https://image.tmdb.org/t/p/${size}${path}` : null;
}
export function logoUrl(path?: string | null, size = "w185"): string | null {
  return path ? `https://image.tmdb.org/t/p/${size}${path}` : null;
}

// ---------- Trending / lists ----------
export function getTrending(mediaType: MediaType | "all" = "all", timeWindow: "day" | "week" = "week") {
  return tmdbFetch<Paginated<MovieResult>>(`/trending/${mediaType}/${timeWindow}`);
}

export function getMovieList(
  category: "popular" | "top_rated" | "now_playing" | "upcoming",
  page = 1
) {
  return tmdbFetch<Paginated<MovieResult>>(`/movie/${category}?page=${page}`);
}

export function getTvList(category: "popular" | "top_rated" | "airing_today" | "on_the_air", page = 1) {
  return tmdbFetch<Paginated<MovieResult>>(`/tv/${category}?page=${page}`);
}

// ---------- Details ----------
export function getDetails(mediaType: MediaType, id: number | string) {
  return tmdbFetch<MovieDetail>(`/${mediaType}/${id}?append_to_response=videos,credits,external_ids`);
}

export function getCredits(mediaType: MediaType, id: number | string) {
  return tmdbFetch<{ id: number; cast: CastMember[] }>(`/${mediaType}/${id}/credits`);
}

export function getSimilar(mediaType: MediaType, id: number | string, page = 1) {
  return tmdbFetch<Paginated<MovieResult>>(`/${mediaType}/${id}/similar?page=${page}`);
}

export function getRecommendations(mediaType: MediaType, id: number | string, page = 1) {
  return tmdbFetch<Paginated<MovieResult>>(`/${mediaType}/${id}/recommendations?page=${page}`);
}

export function getWatchProviders(mediaType: MediaType, id: number | string) {
  return tmdbFetch<{ id: number; results: Record<string, WatchProviders> }>(
    `/${mediaType}/${id}/watch/providers`
  );
}

// ---------- Genres ----------
export function getGenres(mediaType: MediaType = "movie") {
  return tmdbFetch<GenreResponse>(`/genre/${mediaType}/list`, undefined, "en-US");
}

// ---------- Discover ----------
export type SortBy =
  | "popularity.desc"
  | "popularity.asc"
  | "vote_average.desc"
  | "vote_average.asc"
  | "primary_release_date.desc"
  | "primary_release_date.asc"
  | "title.asc"
  | "original_title.asc";

export function getDiscover(params: {
  mediaType: MediaType;
  genreId?: number | null;
  sortBy?: SortBy;
  page?: number;
  withKeywords?: string;
  minVote?: number;
  year?: number;
}) {
  const { mediaType, genreId, sortBy = "popularity.desc", page = 1, minVote, year } = params;
  const qs = [
    `page=${page}`,
    `sort_by=${sortBy}`,
    genreId ? `with_genres=${genreId}` : "",
    minVote ? `vote_count.gte=${minVote}` : "",
    year ? `primary_release_year=${year}` : "",
  ]
    .filter(Boolean)
    .join("&");
  return tmdbFetch<Paginated<MovieResult>>(`/discover/${mediaType}?${qs}`);
}

// ---------- Search ----------
export function searchAll(query: string, page = 1, mediaType?: MediaType) {
  const type = mediaType ? `&include_adult=false` : "";
  void type;
  return tmdbFetch<Paginated<MovieResult>>(
    `/search/multi?query=${encodeURIComponent(query)}&page=${page}`
  );
}

export function searchMedia(query: string, mediaType: MediaType, page = 1) {
  return tmdbFetch<Paginated<MovieResult>>(
    `/search/${mediaType}?query=${encodeURIComponent(query)}&page=${page}`
  );
}
