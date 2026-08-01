"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import { cn } from "@/lib/utils";
import { backdropUrl, posterUrl } from "@/lib/tmdb";
import { mediaYear, toWatchItem } from "@/lib/media";
import { formatRating, formatRuntime, formatVotes, mediaTitle, toFa } from "@/lib/format";
import type { MediaType, MovieResult } from "@/lib/types";
import { FavoriteButton, WatchlistButton } from "@/components/watch-buttons";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export function HeroSection({ items }: { items: MovieResult[] }) {
  const [index, setIndex] = useState(0);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);

  const items_ = items.slice(0, 6);

  const go = useCallback(
    (dir: 1 | -1) => {
      setIndex((i) => (i + dir + items_.length) % items_.length);
    },
    [items_.length]
  );

  useEffect(() => {
    if (items_.length < 2) return;
    timer.current = setInterval(() => setIndex((i) => (i + 1) % items_.length), 6000);
    return () => {
      if (timer.current) clearInterval(timer.current);
    };
  }, [items_.length]);

  if (items_.length === 0) return null;

  const item = items_[index];
  const mediaType = (item.media_type as MediaType) || "movie";
  const watchItem = toWatchItem(item, mediaType);

  return (
    <section className="relative">
      <div className="relative aspect-[16/10] w-full overflow-hidden sm:aspect-[16/9] md:aspect-[21/9]">
        {items_.map((it, i) => (
          <div
            key={it.id}
            className={cn(
              "absolute inset-0 transition-opacity duration-700",
              i === index ? "opacity-100" : "opacity-0"
            )}
            aria-hidden={i !== index}
          >
            {backdropUrl(it.backdrop_path, "w1280") ? (
              <Image
                src={backdropUrl(it.backdrop_path, "w1280")!}
                alt={mediaTitle(it)}
                fill
                priority={i === 0}
                sizes="100vw"
                className="object-cover"
              />
            ) : null}
          </div>
        ))}

        {/* gradients */}
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/30 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-l from-transparent via-background/40 to-background" />

        {/* content */}
        <div className="absolute inset-0 flex items-end sm:items-center">
          <div className="mx-auto w-full max-w-7xl px-4 pb-8 sm:px-6 md:pb-12 lg:px-8">
            <div className="flex items-start gap-4 sm:gap-6">
              <div className="hidden shrink-0 sm:block">
                <div className="relative aspect-[2/3] w-36 overflow-hidden rounded-xl shadow-2xl shadow-black/50 ring-1 ring-white/10 lg:w-48">
                  {posterUrl(item.poster_path, "w342") ? (
                    <Image
                      src={posterUrl(item.poster_path, "w342")!}
                      alt={mediaTitle(item)}
                      fill
                      sizes="192px"
                      className="object-cover"
                    />
                  ) : null}
                </div>
              </div>

              <div className="max-w-xl">
                <div className="mb-2 flex flex-wrap items-center gap-2">
                  <Badge variant="secondary" className="gap-1 bg-black/50 text-amber-400 backdrop-blur">
                    <Star className="size-3 fill-amber-400 text-amber-400" />
                    {formatRating(item.vote_average)}
                  </Badge>
                  {mediaType === "tv" ? (
                    <Badge variant="secondary" className="bg-black/50 backdrop-blur">
                      سریال
                    </Badge>
                  ) : null}
                </div>
                <h1 className="line-clamp-2 text-2xl font-extrabold leading-tight sm:text-3xl lg:text-4xl">
                  {mediaTitle(item)}
                </h1>
                <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted-foreground">
                  {mediaYear(item) && <span>{toFa(mediaYear(item)!)}</span>}
                  {item.media_type !== "tv" && formatRuntime((item as { runtime?: number }).runtime) && (
                    <span>{formatRuntime((item as { runtime?: number }).runtime)}</span>
                  )}
                  {item.vote_count ? (
                    <span>{formatVotes(item.vote_count)} بازدید</span>
                  ) : null}
                </div>
                <p className="mt-3 hidden max-h-16 line-clamp-2 text-sm leading-6 text-muted-foreground sm:line-clamp-3 sm:block">
                  {item.overview}
                </p>
                <div className="mt-4 flex items-center gap-2">
                  <Button asChild size="sm" className="h-9 gap-1.5 px-4">
                    <Link href={`/${mediaType}/${item.id}`}>مشاهده جزییات</Link>
                  </Button>
                  <FavoriteButton item={watchItem} variant="outline" className="bg-black/40" />
                  <WatchlistButton item={watchItem} variant="outline" className="h-9 bg-black/40" />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* arrows */}
        {items_.length > 1 && (
          <>
            <button
              type="button"
              onClick={() => go(1)}
              aria-label="بعدی"
              className="absolute start-3 top-1/2 z-10 hidden -translate-y-1/2 rounded-full bg-black/40 p-2 text-white backdrop-blur transition hover:bg-black/70 md:block"
            >
              <ChevronLeft className="size-5" />
            </button>
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label="قبلی"
              className="absolute end-3 top-1/2 z-10 hidden -translate-y-1/2 rounded-full bg-black/40 p-2 text-white backdrop-blur transition hover:bg-black/70 md:block"
            >
              <ChevronRight className="size-5" />
            </button>
          </>
        )}
      </div>

      {/* dots */}
      {items_.length > 1 && (
        <div className="flex items-center justify-center gap-1.5 pb-4 pt-3">
          {items_.map((it, i) => (
            <button
              key={it.id}
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`اسلاید ${toFa(i + 1)}`}
              className={cn(
                "h-1.5 rounded-full transition-all",
                i === index ? "w-6 bg-brand" : "w-1.5 bg-muted-foreground/40 hover:bg-muted-foreground/70"
              )}
            />
          ))}
        </div>
      )}
    </section>
  );
}
