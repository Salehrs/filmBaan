export type MediaType = "movie" | "tv";

export interface Genre {
  id: number;
  name: string;
}

export interface MovieResult {
  id: number;
  title?: string;
  name?: string;
  original_title?: string;
  original_name?: string;
  overview?: string;
  poster_path?: string | null;
  backdrop_path?: string | null;
  release_date?: string;
  first_air_date?: string;
  vote_average?: number;
  vote_count?: number;
  popularity?: number;
  genre_ids?: number[];
  media_type?: MediaType | "person";
}

export interface MovieDetail {
  id: number;
  title?: string;
  name?: string;
  original_title?: string;
  original_name?: string;
  tagline?: string;
  overview?: string;
  poster_path?: string | null;
  backdrop_path?: string | null;
  release_date?: string;
  first_air_date?: string;
  runtime?: number;
  episode_run_time?: number[];
  vote_average?: number;
  vote_count?: number;
  popularity?: number;
  budget?: number;
  revenue?: number;
  status?: string;
  original_language?: string;
  genres?: Genre[];
  production_countries?: { iso_3166_1: string; name: string }[];
  spoken_languages?: { english_name: string; name: string }[];
  adult?: boolean;
  imdb_id?: string;
  homepage?: string;
  number_of_seasons?: number;
  number_of_episodes?: number;
  videos?: { results: VideoResult[] };
  credits?: {
    cast: CastMember[];
    crew: { id: number; name: string; job: string }[];
  };
  external_ids?: {
    imdb_id?: string | null;
    wikidata_id?: string | null;
    facebook_id?: string | null;
  };
}

export interface CastMember {
  id: number;
  name: string;
  character?: string;
  profile_path?: string | null;
  order?: number;
}

export interface VideoResult {
  id: string;
  key: string;
  name: string;
  site?: string;
  type?: string;
}

export interface Paginated<T> {
  page: number;
  results: T[];
  total_pages: number;
  total_results: number;
}

export interface GenreResponse {
  genres: Genre[];
}

export interface ProviderItem {
  display_priority?: number;
  logo_path?: string | null;
  provider_name: string;
}

export interface WatchProviders {
  flatrate?: ProviderItem[];
  rent?: ProviderItem[];
  buy?: ProviderItem[];
}
