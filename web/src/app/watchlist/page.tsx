"use client";

import Link from "next/link";
import { Heart, ListPlus, Search } from "lucide-react";
import { toFa } from "@/lib/format";
import { useWatchlist } from "@/hooks/use-watchlist";
import { SavedCard } from "@/components/saved-card";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

function EmptyState({ icon, title, text }: { icon: React.ReactNode; title: string; text: string }) {
  return (
    <div className="flex flex-col items-center py-16 text-center">
      <div className="mb-3 flex size-14 items-center justify-center rounded-2xl bg-secondary text-muted-foreground">
        {icon}
      </div>
      <p className="text-base font-bold">{title}</p>
      <p className="mt-1 max-w-sm text-sm text-muted-foreground">{text}</p>
      <Button asChild variant="outline" className="mt-5 gap-2">
        <Link href="/search">
          <Search className="size-4" />
          رفتن به جستجو
        </Link>
      </Button>
    </div>
  );
}

function GridSkeleton() {
  return (
    <div className="grid grid-cols-3 gap-3 sm:grid-cols-4 sm:gap-4 lg:grid-cols-5 xl:grid-cols-6">
      {Array.from({ length: 6 }).map((_, i) => (
        <Skeleton key={i} className="aspect-[2/3] rounded-xl" />
      ))}
    </div>
  );
}

export default function WatchlistPage() {
  const { favorites, watchlist, hydrated, removeFromFavorites, removeFromWatchlist } =
    useWatchlist();

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div>
        <h1 className="text-xl font-extrabold sm:text-2xl">علاقه‌مندی‌ها و واچ‌لیست</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          محتوای مورد علاقه‌ات را اینجا نگه دار؛ داده‌ها در همین مرورگر ذخیره می‌شوند.
        </p>
      </div>

      <Tabs defaultValue="favorites" className="mt-6">
        <TabsList className="h-11">
          <TabsTrigger value="favorites" className="gap-2">
            <Heart className="size-4" />
            علاقه‌مندی‌ها {hydrated && favorites.length > 0 ? `(${toFa(favorites.length)})` : ""}
          </TabsTrigger>
          <TabsTrigger value="watchlist" className="gap-2">
            <ListPlus className="size-4" />
            واچ‌لیست {hydrated && watchlist.length > 0 ? `(${toFa(watchlist.length)})` : ""}
          </TabsTrigger>
        </TabsList>

        <TabsContent value="favorites" className="mt-6">
          {!hydrated ? (
            <GridSkeleton />
          ) : favorites.length === 0 ? (
            <EmptyState
              icon={<Heart className="size-6" />}
              title="هنوز چیزی ذخیره نکرده‌ای"
              text="با کلیک روی آیکون قلب در کارت‌ها یا صفحه هر فیلم، آن را به علاقه‌مندی‌هایت اضافه کن."
            />
          ) : (
            <div className="grid grid-cols-3 gap-3 sm:grid-cols-4 sm:gap-4 lg:grid-cols-5 xl:grid-cols-6">
              {favorites.map((item) => (
                <SavedCard
                  key={item.key}
                  item={item}
                  onRemove={() => removeFromFavorites(item.key)}
                />
              ))}
            </div>
          )}
        </TabsContent>

        <TabsContent value="watchlist" className="mt-6">
          {!hydrated ? (
            <GridSkeleton />
          ) : watchlist.length === 0 ? (
            <EmptyState
              icon={<ListPlus className="size-6" />}
              title="واچ‌لیست تو خالی است"
              text="با دکمه «افزودن به واچ‌لیست» در صفحه هر فیلم، آن را برای تماشای بعدی نگه دار."
            />
          ) : (
            <div className="grid grid-cols-3 gap-3 sm:grid-cols-4 sm:gap-4 lg:grid-cols-5 xl:grid-cols-6">
              {watchlist.map((item) => (
                <SavedCard
                  key={item.key}
                  item={item}
                  onRemove={() => removeFromWatchlist(item.key)}
                />
              ))}
            </div>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}
