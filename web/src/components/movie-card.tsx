import Image from "next/image";
import Link from "next/link";
import { Film, Star } from "lucide-react";
import { cn } from "@/lib/utils";
import { posterUrl } from "@/lib/tmdb";
import { mediaYear, toWatchItem } from "@/lib/media";
import { formatRating, formatVotes, toFa } from "@/lib/format";
import type { MediaType, MovieResult } from "@/lib/types";
import { FavoriteButton, WatchlistButton } from "@/components/watch-buttons";

export function PosterFallback({
  className,
  iconSize = 32,
}: {
  className?: string;
  iconSize?: number;
}) {
  return (
    <div
      className={cn(
        "flex size-full items-center justify-center bg-gradient-to-br from-secondary to-muted text-muted-foreground",
        className
      )}
    >
      <Film style={{ width: iconSize, height: iconSize }} className="opacity-60" />
    </div>
  );
}

function RatingBadge({ rating, className }: { rating?: number; className?: string }) {
  return (
    <div
      className={cn(
        "pointer-events-none absolute top-2 start-2 z-20 flex items-center gap-1 rounded-md bg-black/70 px-1.5 py-0.5 backdrop-blur",
        className
      )}
    >
      <Star className="size-3 fill-amber-400 text-amber-400" />
      <span className="text-[11px] font-bold leading-none text-amber-400">
        {formatRating(rating)}
      </span>
    </div>
  );
}

export function MovieCard({
  item,
  mediaType,
  className,
  showMeta = true,
  priority = false,
}: {
  item: MovieResult;
  mediaType: MediaType;
  className?: string;
  showMeta?: boolean;
  priority?: boolean;
}) {
  const poster = posterUrl(item.poster_path, "w500");
  const href = `/${mediaType}/${item.id}`;
  const year = mediaYear(item);
  const watchItem = toWatchItem(item, mediaType);

  return (
    <div className={cn("group relative flex flex-col", className)}>
      <div className="relative overflow-hidden rounded-xl bg-muted">
        <Link href={href} className="block" aria-label={item.title || item.name}>
          <div className="relative aspect-[2/3] w-full">
            {poster ? (
              <Image
                src={poster}
                alt={item.title || item.name || "پوستر"}
                fill
                sizes="(max-width: 640px) 45vw, (max-width: 1024px) 25vw, 220px"
                priority={priority}
                className="object-cover transition-transform duration-300 group-hover:scale-105"
              />
            ) : (
              <PosterFallback />
            )}
          </div>
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/70 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
        </Link>

        <RatingBadge rating={item.vote_average} />

        {item.media_type === "person" ? null : (
          <div className="absolute end-2 top-2 z-20 hidden flex-col gap-1.5 transition-all duration-200 group-hover:flex">
            <FavoriteButton item={watchItem} className="bg-black/60 text-white hover:bg-black/80" />
            <WatchlistButton item={watchItem} className="bg-black/60 text-white hover:bg-black/80" />
          </div>
        )}
      </div>

      {showMeta && (
        <div className="mt-2 space-y-0.5 px-0.5">
          <Link href={href} className="line-clamp-1 text-sm font-medium leading-5 hover:text-brand">
            {item.title || item.name || "—"}
          </Link>
          <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
            {year && <span>{toFa(year)}</span>}
            {item.vote_count ? (
              <>
                {year && <span className="opacity-50">•</span>}
                <span>{formatVotes(item.vote_count)} بازدید</span>
              </>
            ) : null}
          </div>
        </div>
      )}
    </div>
  );
}
