import { posterUrl, backdropUrl } from "./tmdb";
import { formatYear, mediaTitle } from "./format";
import type { WatchItem } from "@/hooks/use-watchlist";
import type { MediaType, MovieDetail, MovieResult } from "./types";

export function mediaKey(id: number | string, mediaType: MediaType): string {
  return `${mediaType}:${id}`;
}

export function mediaYear(item: MovieResult | MovieDetail): string | null {
  return formatYear(item.release_date || item.first_air_date);
}

export function toWatchItem(
  item: MovieResult | MovieDetail,
  mediaType: MediaType
): WatchItem {
  return {
    key: mediaKey(item.id, mediaType),
    mediaType,
    id: item.id,
    title: mediaTitle(item),
    poster: posterUrl(item.poster_path, "w342"),
    backdrop: backdropUrl(item.backdrop_path, "w780"),
    year: mediaYear(item),
    rating: item.vote_average ?? null,
  };
}
