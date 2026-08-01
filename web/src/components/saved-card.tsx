"use client";

import Image from "next/image";
import Link from "next/link";
import { Star, X } from "lucide-react";
import { formatRating, toFa } from "@/lib/format";
import type { WatchItem } from "@/hooks/use-watchlist";
import { PosterFallback } from "@/components/movie-card";

export function SavedCard({
  item,
  onRemove,
}: {
  item: WatchItem;
  onRemove: () => void;
}) {
  return (
    <div className="group relative overflow-hidden rounded-xl bg-muted">
      <Link
        href={`/${item.mediaType}/${item.id}`}
        className="block"
        aria-label={item.title}
      >
        <div className="relative aspect-[2/3] w-full">
          {item.poster ? (
            <Image
              src={item.poster}
              alt={item.title}
              fill
              sizes="(max-width: 640px) 45vw, (max-width: 1024px) 25vw, 220px"
              className="object-cover transition-transform duration-300 group-hover:scale-105"
            />
          ) : (
            <PosterFallback />
          )}
        </div>
        <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent px-3 pb-2 pt-8">
          <p className="line-clamp-1 text-sm font-medium">{item.title}</p>
          <p className="mt-0.5 flex items-center gap-2 text-xs text-muted-foreground">
            {item.rating !== null && (
              <span className="flex items-center gap-1 text-amber-400">
                <Star className="size-3 fill-amber-400" />
                {formatRating(item.rating)}
              </span>
            )}
            {item.year && <span>{toFa(item.year)}</span>}
          </p>
        </div>
      </Link>

      <button
        type="button"
        onClick={onRemove}
        aria-label={`حذف ${item.title}`}
        className="absolute end-2 top-2 flex size-7 items-center justify-center rounded-full bg-black/60 text-white/80 backdrop-blur transition hover:bg-brand hover:text-white"
      >
        <X className="size-4" />
      </button>
    </div>
  );
}
