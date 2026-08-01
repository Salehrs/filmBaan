import type { MediaType, MovieResult } from "@/lib/types";
import { MovieCard } from "@/components/movie-card";

export function MediaGrid({
  items,
  mediaType,
}: {
  items: MovieResult[];
  mediaType: MediaType;
}) {
  if (items.length === 0) {
    return (
      <div className="py-20 text-center text-sm text-muted-foreground">
        موردی یافت نشد.
      </div>
    );
  }
  return (
    <div className="grid grid-cols-3 gap-3 sm:grid-cols-4 sm:gap-4 lg:grid-cols-5 xl:grid-cols-6">
      {items.map((item, i) => (
        <MovieCard key={`${mediaType}-${item.id}`} item={item} mediaType={mediaType} priority={i < 6} />
      ))}
    </div>
  );
}
