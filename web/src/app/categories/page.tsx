import { hasCredentials } from "@/lib/tmdb-config";
import { getGenres } from "@/lib/tmdb";
import { toFa } from "@/lib/format";
import { translateGenreName } from "@/lib/genres";
import type { MediaType } from "@/lib/types";
import { SetupNeeded } from "@/components/setup-needed";

const GRADIENTS = [
  "from-rose-600/40 to-orange-600/10",
  "from-indigo-600/40 to-sky-600/10",
  "from-emerald-600/40 to-teal-600/10",
  "from-amber-600/40 to-red-600/10",
  "from-violet-600/40 to-fuchsia-600/10",
  "from-cyan-600/40 to-blue-600/10",
];

function GenreCard({
  name,
  href,
  index,
  mediaType,
}: {
  name: string;
  href: string;
  index: number;
  mediaType: MediaType;
}) {
  return (
    <a
      href={href}
      className={`group relative flex h-24 items-end overflow-hidden rounded-2xl bg-gradient-to-tl p-4 ring-1 ring-white/5 transition hover:ring-white/20 ${GRADIENTS[index % GRADIENTS.length]}`}
    >
      <div>
        <p className="text-base font-bold">{name}</p>
        <p className="text-xs text-muted-foreground">
          {mediaType === "movie" ? "فیلم" : "سریال"}
        </p>
      </div>
      <span className="absolute -end-3 -top-3 text-5xl font-black text-white/5 transition group-hover:scale-110">
        {toFa(index + 1)}
      </span>
    </a>
  );
}

async function GenreSection({ mediaType, title }: { mediaType: MediaType; title: string }) {
  let genres: { genres: { id: number; name: string }[] } = { genres: [] };
  try {
    genres = await getGenres(mediaType);
  } catch {
    return null;
  }
  if (genres.genres.length === 0) return null;
  return (
    <section>
      <h2 className="mb-4 text-lg font-bold">{title}</h2>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
        {genres.genres.map((g, i) => (
          <GenreCard
            key={g.id}
            name={translateGenreName(g.id, g.name)}
            href={`/category/${mediaType}?genre=${g.id}`}
            index={i}
            mediaType={mediaType}
          />
        ))}
      </div>
    </section>
  );
}

export default async function CategoriesPage() {
  if (!hasCredentials()) return <SetupNeeded />;

  return (
    <div className="mx-auto max-w-7xl space-y-10 px-4 py-8 sm:px-6 lg:px-8">
      <div>
        <h1 className="text-xl font-extrabold sm:text-2xl">دسته‌بندی‌ها</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          بر اساس ژانر جستجو کن؛ فیلم و سریال جداگانه دسته‌بندی شده‌اند.
        </p>
      </div>

      <div className="space-y-10">
        <GenreSection mediaType="movie" title="ژانرهای فیلم" />
        <GenreSection mediaType="tv" title="ژانرهای سریال" />
      </div>
    </div>
  );
}
