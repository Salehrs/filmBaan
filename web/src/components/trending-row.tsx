import Link from "next/link";
import Image from "next/image";
import { Flame, Star } from "lucide-react";
import { posterUrl } from "@/lib/tmdb";
import { toFa } from "@/lib/format";
import type { MediaType, MovieResult } from "@/lib/types";
import { PosterFallback } from "@/components/movie-card";

const RANK_COLORS = ["text-rose-500", "text-orange-400", "text-amber-400"];

export function TrendingRow({
  items,
  mediaType,
}: {
  items: MovieResult[];
  mediaType: MediaType;
}) {
  if (items.length === 0) return null;
  const list = items.slice(0, 10);

  return (
    <section>
      <div className="mb-3 flex items-center gap-2">
        <Flame className="size-5 text-brand" />
        <h2 className="text-base font-bold sm:text-lg">داغ‌ترین‌های هفته</h2>
      </div>

      <div className="grid gap-x-4 gap-y-3 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((item, i) => (
          <Link
            key={`${mediaType}-${item.id}`}
            href={`/${mediaType}/${item.id}`}
            className="group flex items-center gap-3 rounded-xl p-2 transition hover:bg-secondary/60"
          >
            <span
              className={`w-6 shrink-0 text-center text-2xl font-black ${
                RANK_COLORS[i] ?? "text-muted-foreground/60"
              }`}
            >
              {toFa(i + 1)}
            </span>
            <div className="relative aspect-[2/3] w-12 shrink-0 overflow-hidden rounded-md bg-muted">
              {posterUrl(item.poster_path, "w185") ? (
                <Image
                  src={posterUrl(item.poster_path, "w185")!}
                  alt=""
                  fill
                  sizes="48px"
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
              ) : (
                <PosterFallback iconSize={18} />
              )}
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium group-hover:text-brand">
                {item.title || item.name}
              </p>
              <p className="mt-1 flex items-center gap-1 text-xs text-muted-foreground">
                <Star className="size-3 fill-amber-400 text-amber-400" />
                {toFa((item.vote_average ?? 0).toFixed(1))}
                {item.release_date ? ` • ${toFa(item.release_date.slice(0, 4))}` : ""}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
