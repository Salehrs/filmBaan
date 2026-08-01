"use client";

import { Heart, ListPlus } from "lucide-react";
import { cn } from "@/lib/utils";
import { useWatchlist, type WatchItem } from "@/hooks/use-watchlist";
import { Button } from "@/components/ui/button";

export function FavoriteButton({
  item,
  variant = "ghost",
  className,
  withLabel = false,
}: {
  item: WatchItem;
  variant?: "ghost" | "solid" | "outline";
  className?: string;
  withLabel?: boolean;
}) {
  const { isFavorite, toggleFavorite } = useWatchlist();
  const active = isFavorite(item.key);

  return (
    <Button
      type="button"
      variant={variant === "ghost" ? "ghost" : variant === "outline" ? "outline" : "default"}
      className={cn(
        active && variant === "ghost" && "bg-brand/20 text-brand",
        className
      )}
      onClick={() => toggleFavorite(item)}
      aria-pressed={active}
    >
      <Heart className={cn("size-4", active && "fill-brand text-brand", withLabel && "ms-0 me-2")} />
      {withLabel && (active ? "در علاقه‌مندی‌ها" : "افزودن به علاقه‌مندی‌ها")}
    </Button>
  );
}

export function WatchlistButton({
  item,
  variant = "ghost",
  className,
  withLabel = false,
}: {
  item: WatchItem;
  variant?: "ghost" | "solid" | "outline";
  className?: string;
  withLabel?: boolean;
}) {
  const { isInWatchlist, toggleWatchlist } = useWatchlist();
  const active = isInWatchlist(item.key);

  return (
    <Button
      type="button"
      variant={variant === "ghost" ? "ghost" : variant === "outline" ? "outline" : "default"}
      className={cn(
        active && variant === "ghost" && "bg-brand/20 text-brand",
        className
      )}
      onClick={() => toggleWatchlist(item)}
      aria-pressed={active}
    >
      <ListPlus className={cn("size-4", withLabel && "ms-0 me-2", active && "text-brand")} />
      {withLabel && (active ? "در واچ‌لیست" : "افزودن به واچ‌لیست")}
    </Button>
  );
}
