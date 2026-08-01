"use client";

import { useMemo, useState } from "react";
import { ArrowDownWideNarrow } from "lucide-react";
import { cn } from "@/lib/utils";
import { toFa } from "@/lib/format";
import type { MediaType, MovieResult } from "@/lib/types";
import { MovieCard } from "@/components/movie-card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

type SortKey = "popularity" | "rating" | "newest" | "title";

const SORTS: { value: SortKey; label: string }[] = [
  { value: "popularity", label: "بیشترین بازدید" },
  { value: "rating", label: "بالاترین امتیاز" },
  { value: "newest", label: "جدیدترین" },
  { value: "title", label: "بر اساس الفبا" },
];

const TYPE_FILTERS: { value: "all" | MediaType; label: string }[] = [
  { value: "all", label: "همه" },
  { value: "movie", label: "فیلم" },
  { value: "tv", label: "سریال" },
];

function dateOf(item: MovieResult): number {
  return new Date(item.release_date || item.first_air_date || "").getTime() || 0;
}

export function SearchResults({
  items,
  totalResults,
}: {
  items: MovieResult[];
  totalResults: number;
}) {
  const [sort, setSort] = useState<SortKey>("popularity");
  const [type, setType] = useState<"all" | MediaType>("all");

  const filtered = useMemo(() => {
    let list = items;
    if (type !== "all") {
      list = list.filter((i) => i.media_type === type);
    }
    const sorted = [...list];
    switch (sort) {
      case "popularity":
        sorted.sort((a, b) => (b.popularity ?? 0) - (a.popularity ?? 0));
        break;
      case "rating":
        sorted.sort((a, b) => (b.vote_average ?? 0) - (a.vote_average ?? 0));
        break;
      case "newest":
        sorted.sort((a, b) => dateOf(b) - dateOf(a));
        break;
      case "title":
        sorted.sort((a, b) =>
          (a.title || a.name || "").localeCompare(b.title || b.name || "", "fa")
        );
        break;
    }
    return sorted;
  }, [items, sort, type]);

  if (items.length === 0) {
    return (
      <div className="py-24 text-center">
        <p className="text-base font-medium">نتیجه‌ای یافت نشد</p>
        <p className="mt-1 text-sm text-muted-foreground">عبارت دیگری را جستجو کن.</p>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-1.5">
          {TYPE_FILTERS.map((t) => (
            <button
              key={t.value}
              type="button"
              onClick={() => setType(t.value)}
              className={cn(
                "rounded-full border px-4 py-1.5 text-sm transition",
                type === t.value
                  ? "border-brand bg-brand text-white"
                  : "border-border bg-secondary/50 text-muted-foreground hover:text-foreground"
              )}
            >
              {t.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <span className="hidden text-xs text-muted-foreground sm:inline">
            {toFa(filtered.length)} نتیجه از {toFa(totalResults)} مورد
          </span>
          <Select value={sort} onValueChange={(v) => setSort(v as SortKey)}>
            <SelectTrigger className="h-9 gap-2" aria-label="مرتب‌سازی">
              <ArrowDownWideNarrow className="size-4 text-muted-foreground" />
              <SelectValue />
            </SelectTrigger>
            <SelectContent align="end">
              {SORTS.map((s) => (
                <SelectItem key={s.value} value={s.value}>
                  {s.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-3 sm:grid-cols-4 sm:gap-4 lg:grid-cols-5 xl:grid-cols-6">
        {filtered.map((item, i) => {
          const mediaType = (item.media_type === "tv" ? "tv" : "movie") as MediaType;
          return (
            <MovieCard key={`${mediaType}-${item.id}`} item={item} mediaType={mediaType} priority={i < 6} />
          );
        })}
      </div>
    </div>
  );
}
