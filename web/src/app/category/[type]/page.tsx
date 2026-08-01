import { notFound } from "next/navigation";
import { hasCredentials } from "@/lib/tmdb-config";
import { getDiscover, getGenres, type SortBy } from "@/lib/tmdb";
import { toFa } from "@/lib/format";
import { translateGenreName } from "@/lib/genres";
import type { MediaType } from "@/lib/types";
import { MediaGrid } from "@/components/media-grid";
import { Pagination } from "@/components/pagination";
import { SortSelect, type SortOption } from "@/components/sort-select";
import { SetupNeeded } from "@/components/setup-needed";
import { Skeleton } from "@/components/ui/skeleton";

const SORT_OPTIONS: Record<MediaType, SortOption[]> = {
  movie: [
    { value: "popularity.desc", label: "بیشترین بازدید" },
    { value: "vote_average.desc", label: "بالاترین امتیاز" },
    { value: "primary_release_date.desc", label: "جدیدترین" },
    { value: "title.asc", label: "بر اساس الفبا" },
  ],
  tv: [
    { value: "popularity.desc", label: "بیشترین بازدید" },
    { value: "vote_average.desc", label: "بالاترین امتیاز" },
    { value: "first_air_date.desc", label: "جدیدترین" },
    { value: "name.asc", label: "بر اساس الفبا" },
  ],
};

function isSort(v: string | undefined, type: MediaType): SortBy {
  const values = SORT_OPTIONS[type].map((o) => o.value);
  return (v && values.includes(v) ? v : "popularity.desc") as SortBy;
}

export default async function CategoryPage({
  params,
  searchParams,
}: {
  params: Promise<{ type: string }>;
  searchParams: Promise<{ genre?: string; sort?: string; page?: string }>;
}) {
  const { type } = await params;
  if (type !== "movie" && type !== "tv") notFound();
  const mediaType = type as MediaType;

  if (!hasCredentials()) return <SetupNeeded />;

  const sp = await searchParams;
  const genreId = sp.genre ? Number(sp.genre) : null;
  const sortBy = isSort(sp.sort, mediaType);
  const page = Math.max(1, Number(sp.page) || 1);

  const [discover, genreData] = await Promise.allSettled([
    getDiscover({ mediaType, genreId, sortBy, page }),
    getGenres(mediaType),
  ]);

  const items = discover.status === "fulfilled" ? discover.value.results : [];
  const total = discover.status === "fulfilled" ? discover.value.total_results : 0;
  const totalPages = discover.status === "fulfilled" ? discover.value.total_pages : 1;
  const genres = genreData.status === "fulfilled" ? genreData.value.genres : [];
  const activeGenre = genres.find((g) => g.id === genreId);

  const title = mediaType === "movie" ? "فیلم‌ها" : "سریال‌ها";

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-xl font-extrabold sm:text-2xl">
            {activeGenre ? activeGenre.name : title}
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            {toFa(total)} عنوان • صفحه {toFa(page)}
          </p>
        </div>
        <SortSelect value={sortBy} options={SORT_OPTIONS[mediaType]} />
      </div>

      {/* genre chips */}
      <div className="row-mask -mx-4 mb-6 overflow-x-auto no-scrollbar px-4 sm:mx-0 sm:px-0">
        <div className="flex w-max gap-2">
          <a
            href={`/category/${mediaType}`}
            className={`shrink-0 rounded-full border px-4 py-1.5 text-sm transition ${
              !genreId
                ? "border-brand bg-brand text-white"
                : "border-border bg-secondary/50 text-muted-foreground hover:text-foreground"
            }`}
          >
            همه
          </a>
          {genres.map((g) => (
            <a
              key={g.id}
              href={`/category/${mediaType}?genre=${g.id}`}
              className={`shrink-0 rounded-full border px-4 py-1.5 text-sm transition ${
                genreId === g.id
                  ? "border-brand bg-brand text-white"
                  : "border-border bg-secondary/50 text-muted-foreground hover:text-foreground"
              }`}
            >
              {translateGenreName(g.id, g.name)}
            </a>
          ))}
        </div>
      </div>

      {items.length > 0 ? (
        <MediaGrid items={items} mediaType={mediaType} />
      ) : (
        <Skeleton className="h-40 w-full" />
      )}

      <Pagination page={page} totalPages={totalPages} />
    </div>
  );
}
