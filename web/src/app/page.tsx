import { Suspense } from "react";
import { hasCredentials } from "@/lib/tmdb-config";
import { getTrending, getMovieList, getTvList } from "@/lib/tmdb";
import { HeroSection } from "@/components/hero-section";
import { MovieRow } from "@/components/movie-row";
import { TrendingRow } from "@/components/trending-row";
import { SetupNeeded } from "@/components/setup-needed";
import { Skeleton } from "@/components/ui/skeleton";

function RowSkeleton() {
  return (
    <div className="space-y-3">
      <Skeleton className="h-6 w-40" />
      <div className="flex gap-3">
        {Array.from({ length: 6 }).map((_, i) => (
          <Skeleton key={i} className="aspect-[2/3] w-36 shrink-0 rounded-xl sm:w-44" />
        ))}
      </div>
    </div>
  );
}

export default async function HomePage() {
  if (!hasCredentials()) {
    return <SetupNeeded />;
  }

  const results = await Promise.allSettled([
    getTrending("all", "week"),
    getMovieList("popular"),
    getMovieList("now_playing"),
    getMovieList("top_rated"),
    getMovieList("upcoming"),
    getTvList("popular"),
    getTvList("top_rated"),
  ]);

  const value = (i: number) =>
    results[i].status === "fulfilled" ? results[i].value.results.slice(0, 20) : [];

  return (
    <div>
      <Suspense fallback={<Skeleton className="aspect-[16/9] w-full" />}>
        <HeroSection items={value(0)} />
      </Suspense>

      <div className="mx-auto max-w-7xl space-y-12 px-4 pt-6 sm:px-6 lg:px-8">
        <Suspense fallback={<RowSkeleton />}>
          <TrendingRow items={value(0)} mediaType="movie" />
        </Suspense>

        <Suspense fallback={<RowSkeleton />}>
          <MovieRow
            title="محبوب‌ترین فیلم‌ها"
            subtitle="پرطرفدارترین فیلم‌های این هفته"
            items={value(1)}
            mediaType="movie"
            href="/category/movie?sort=popularity.desc"
          />
        </Suspense>

        <Suspense fallback={<RowSkeleton />}>
          <MovieRow
            title="در حال اکران"
            subtitle="جدیدترین فیلم‌های سینمایی"
            items={value(2)}
            mediaType="movie"
            href="/category/movie?sort=primary_release_date.desc"
          />
        </Suspense>

        <Suspense fallback={<RowSkeleton />}>
          <MovieRow
            title="سریال‌های محبوب"
            items={value(5)}
            mediaType="tv"
            href="/category/tv?sort=popularity.desc"
          />
        </Suspense>

        <Suspense fallback={<RowSkeleton />}>
          <MovieRow
            title="بالاترین امتیاز"
            subtitle="برترین‌های تاریخ سینما بر اساس امتیاز کاربران"
            items={value(3)}
            mediaType="movie"
            href="/search?sort=vote_average.desc"
          />
        </Suspense>

        <Suspense fallback={<RowSkeleton />}>
          <MovieRow
            title="به‌زودی"
            subtitle="انتشارهای پیش‌رو"
            items={value(4)}
            mediaType="movie"
            href="/category/movie?sort=primary_release_date.asc"
          />
        </Suspense>
      </div>
    </div>
  );
}
