import Image from "next/image";
import {
  Calendar,
  Clock,
  Languages,
  MonitorPlay,
  Star,
  Tv,
} from "lucide-react";
import {
  backdropUrl,
  getRecommendations,
  getSimilar,
  getWatchProviders,
  posterUrl,
} from "@/lib/tmdb";
import {
  formatDate,
  formatRating,
  formatRuntime,
  formatVotes,
  mediaTitle,
  toFa,
} from "@/lib/format";
import { toWatchItem } from "@/lib/media";
import { translateGenreName } from "@/lib/genres";
import type { MediaType, MovieDetail, ProviderItem } from "@/lib/types";
import { FavoriteButton, WatchlistButton } from "@/components/watch-buttons";
import { ShareButton } from "@/components/share-button";
import { HeroBackdrop } from "@/components/hero-backdrop";
import { CastRow } from "@/components/cast-row";
import { MovieRow } from "@/components/movie-row";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { PosterFallback } from "@/components/movie-card";

function MetaChip({
  icon,
  children,
}: {
  icon: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground sm:text-sm">
      {icon}
      {children}
    </span>
  );
}

function FactsList({ data, mediaType }: { data: MovieDetail; mediaType: MediaType }) {
  const rows: [string, React.ReactNode][] = [];

  rows.push(["عنوان اصلی", data.original_title || data.original_name || "—"]);
  if (data.tagline) rows.push(["شعار فیلم", data.tagline]);
  rows.push(["سال انتشار", formatDate(data.release_date || data.first_air_date) || "—"]);
  rows.push([
    "مدت زمان",
    mediaType === "movie"
      ? formatRuntime(data.runtime) || "—"
      : data.episode_run_time?.[0]
        ? `${toFa(data.episode_run_time[0])} دقیقه (هر قسمت)`
        : "—",
  ]);
  rows.push(["وضعیت", data.status || "—"]);
  rows.push(["زبان", data.spoken_languages?.map((l) => l.name).slice(0, 2).join("، ") || "—"]);
  rows.push([
    "کشور",
    data.production_countries?.map((c) => c.name).join("، ") || "—",
  ]);
  if (mediaType === "tv") {
    rows.push(["فصل‌ها", data.number_of_seasons ? toFa(data.number_of_seasons) : "—"]);
    rows.push(["قسمت‌ها", data.number_of_episodes ? toFa(data.number_of_episodes) : "—"]);
  }
  if (data.budget) rows.push(["بودجه", `${toFa(data.budget.toLocaleString("en-US"))} دلار`]);
  if (data.revenue) rows.push(["فروش", `${toFa(data.revenue.toLocaleString("en-US"))} دلار`]);
  if (data.imdb_id) {
    rows.push([
      "شناسه IMDB",
      <a
        key="imdb"
        href={`https://www.imdb.com/title/${data.imdb_id}`}
        target="_blank"
        rel="noreferrer"
        className="text-brand underline"
      >
        {data.imdb_id}
      </a>,
    ]);
  }

  return (
    <dl className="grid grid-cols-1 gap-x-8 gap-y-3 sm:grid-cols-2">
      {rows.map(([label, value]) => (
        <div key={String(label)} className="flex items-start justify-between gap-4 border-b border-border/50 pb-2">
          <dt className="shrink-0 text-sm text-muted-foreground">{label}</dt>
          <dd className="text-start text-sm font-medium">{value}</dd>
        </div>
      ))}
    </dl>
  );
}

export async function MediaDetail({
  data,
  mediaType,
}: {
  data: MovieDetail;
  mediaType: MediaType;
}) {
  const [similar, recommendations, providers] = await Promise.allSettled([
    getSimilar(mediaType, data.id),
    getRecommendations(mediaType, data.id),
    getWatchProviders(mediaType, data.id),
  ]);

  const similarItems = similar.status === "fulfilled" ? similar.value.results : [];
  const recItems = recommendations.status === "fulfilled" ? recommendations.value.results : [];

  const backdrop = backdropUrl(data.backdrop_path, "w1280");
  const poster = posterUrl(data.poster_path, "w500");
  const title = mediaTitle(data);
  const watchItem = toWatchItem(data, mediaType);
  const genres = data.genres ?? [];
  const cast = data.credits?.cast ?? [];

  return (
    <div>
      {/* ===== Hero ===== */}
      <div className="relative">
        <div className="relative aspect-[16/10] w-full overflow-hidden sm:aspect-[21/9]">
          <HeroBackdrop backdrop={backdrop} fallback={poster} />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-l from-transparent via-background/20 to-background/70" />
        </div>

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="-mt-28 flex flex-col gap-6 sm:-mt-32 sm:flex-row sm:items-end">
            {/* poster */}
            <div className="relative aspect-[2/3] w-40 shrink-0 self-start overflow-hidden rounded-2xl shadow-2xl shadow-black/60 ring-1 ring-white/10 sm:self-auto sm:w-52 lg:w-60">
              {poster ? (
                <Image src={poster} alt={title} fill priority sizes="240px" className="object-cover" />
              ) : (
                <PosterFallback />
              )}
            </div>

            {/* info */}
            <div className="flex-1 pb-2">
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="secondary" className="gap-1 bg-black/40 text-amber-400 backdrop-blur">
                  <Star className="size-3 fill-amber-400 text-amber-400" />
                  {formatRating(data.vote_average)}
                </Badge>
                {data.vote_count ? (
                  <Badge variant="secondary" className="bg-black/40 backdrop-blur">
                    {formatVotes(data.vote_count)} بازدید
                  </Badge>
                ) : null}
                <Badge variant="secondary" className="bg-black/40 backdrop-blur">
                  {mediaType === "tv" ? "سریال" : "فیلم"}
                </Badge>
              </div>

              <h1 className="mt-3 text-2xl font-extrabold leading-tight sm:text-4xl">{title}</h1>
              {data.tagline ? (
                <p className="mt-1 text-sm text-muted-foreground">{data.tagline}</p>
              ) : null}

              <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5">
                <MetaChip icon={<Calendar className="size-3.5" />}>
                  {formatDate(data.release_date || data.first_air_date) || "—"}
                </MetaChip>
                <MetaChip icon={<Clock className="size-3.5" />}>
                  {mediaType === "movie"
                    ? formatRuntime(data.runtime) || "—"
                    : `${toFa(data.number_of_seasons ?? 0)} فصل`}
                </MetaChip>
                {data.original_language ? (
                  <MetaChip icon={<Languages className="size-3.5" />}>
                    {data.original_language.toUpperCase()}
                  </MetaChip>
                ) : null}
              </div>

              {genres.length > 0 && (
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {genres.map((g) => (
                    <LinkBadge key={g.id} id={g.id} mediaType={mediaType} name={translateGenreName(g.id, g.name)} />
                  ))}
                </div>
              )}

              <div className="mt-5 flex flex-wrap items-center gap-2">
                <FavoriteButton item={watchItem} variant="solid" className="gap-2 px-4" />
                <WatchlistButton
                  item={watchItem}
                  variant="solid"
                  withLabel
                  className="gap-2 bg-secondary px-4 text-foreground hover:bg-accent"
                />
                <ShareButton title={title} />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ===== Body ===== */}
      <div className="mx-auto mt-8 max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[1fr_320px]">
          {/* main column */}
          <div className="min-w-0">
            {data.overview ? (
              <section className="mb-8">
                <h2 className="mb-2 text-base font-bold sm:text-lg">درباره اثر</h2>
                <p className="max-w-3xl text-sm leading-7 text-muted-foreground sm:text-[15px] sm:leading-8">
                  {data.overview}
                </p>
              </section>
            ) : null}

            <Tabs defaultValue="cast" className="mb-10">
              <TabsList className="mb-4 h-10">
                <TabsTrigger value="cast">بازیگران</TabsTrigger>
                <TabsTrigger value="similar">مشابه‌ها</TabsTrigger>
                <TabsTrigger value="info">اطلاعات فنی</TabsTrigger>
              </TabsList>
              <TabsContent value="cast" className="mt-0">
                <CastRow cast={cast} />
              </TabsContent>
              <TabsContent value="similar" className="mt-0">
                <MovieRow title="" items={similarItems} mediaType={mediaType} />
              </TabsContent>
              <TabsContent value="info" className="mt-0">
                <FactsList data={data} mediaType={mediaType} />
              </TabsContent>
            </Tabs>
          </div>

          {/* side column */}
          <aside className="space-y-6">
            <Providers data={providers} />
            <QuickFacts data={data} mediaType={mediaType} />
          </aside>
        </div>

        {similarItems.length > 0 && (
          <MovieRow title="آثار مشابه" items={similarItems} mediaType={mediaType} className="mb-10" />
        )}
        {recItems.length > 0 && (
          <MovieRow
            title="پیشنهاد برای شما"
            items={recItems}
            mediaType={mediaType}
            className="mb-10"
          />
        )}
      </div>
    </div>
  );
}

function LinkBadge({
  id,
  mediaType,
  name,
}: {
  id: number;
  mediaType: MediaType;
  name: string;
}) {
  return (
    <a
      href={`/category/${mediaType}?genre=${id}`}
      className="inline-flex items-center rounded-full border border-border bg-secondary/50 px-3 py-1 text-xs text-muted-foreground transition hover:border-brand/50 hover:text-foreground"
    >
      {name}
    </a>
  );
}

function Providers({
  data,
}: {
  data: PromiseSettledResult<{ id: number; results: Record<string, unknown> }>;
}) {
  if (data.status !== "fulfilled") return null;
  const providers = data.value.results?.["IR"] as Record<string, ProviderItem[]> | undefined;
  if (!providers) return null;
  const list: ProviderItem[] = [
    ...(providers.flatrate ?? []),
    ...(providers.rent ?? []),
    ...(providers.buy ?? []),
  ];
  if (!list.length) return null;
  return (
    <div className="rounded-2xl border border-border/60 bg-card p-4">
      <h3 className="mb-3 flex items-center gap-2 text-sm font-bold">
        <MonitorPlay className="size-4 text-brand" />
        پلتفرم‌های پخش
      </h3>
      <div className="flex flex-wrap gap-2">
        {list.slice(0, 10).map((p) =>
          p.logo_path ? (
            <div key={p.provider_name} className="flex flex-col items-center gap-1">
              <div className="size-10 overflow-hidden rounded-lg bg-secondary">
                <Image
                  src={`https://image.tmdb.org/t/p/w92${p.logo_path}`}
                  alt={p.provider_name}
                  width={40}
                  height={40}
                  className="object-cover"
                />
              </div>
              <span className="text-[9px] text-muted-foreground">{p.provider_name}</span>
            </div>
          ) : null
        )}
      </div>
    </div>
  );
}

function QuickFacts({ data, mediaType }: { data: MovieDetail; mediaType: MediaType }) {
  const facts: React.ReactNode[] = [];
  const year = data.release_date || data.first_air_date;
  if (year) facts.push(`${toFa(year.slice(0, 4))}`);
  if (data.runtime) facts.push(formatRuntime(data.runtime)!);
  if (data.status) facts.push(data.status);
  if (mediaType === "tv" && data.number_of_seasons) facts.push(`${toFa(data.number_of_seasons)} فصل`);
  if (!facts.length) return null;

  return (
    <div className="rounded-2xl border border-border/60 bg-card p-4">
      <h3 className="mb-3 flex items-center gap-2 text-sm font-bold">
        <Tv className="size-4 text-brand" />
        مشخصات کلی
      </h3>
      <ul className="space-y-2 text-sm text-muted-foreground">
        {facts.map((f, i) => (
          <li key={i} className="flex items-center gap-2">
            <span className="size-1.5 rounded-full bg-brand" />
            {f}
          </li>
        ))}
      </ul>
    </div>
  );
}
