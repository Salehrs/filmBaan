import Link from "next/link";
import { hasCredentials } from "@/lib/tmdb-config";
import { searchAll } from "@/lib/tmdb";
import { toFa } from "@/lib/format";
import { SearchBar } from "@/components/search-bar";
import { SearchResults } from "@/components/search-results";
import { Pagination } from "@/components/pagination";
import { SetupNeeded } from "@/components/setup-needed";

const SUGGESTIONS = ["اکشن", "کمدی", "درام", "ترسناک", "علمی تخیلی", "عاشقانه"];

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; page?: string }>;
}) {
  if (!hasCredentials()) return <SetupNeeded />;

  const sp = await searchParams;
  const q = sp.q?.trim() ?? "";
  const page = Math.max(1, Number(sp.page) || 1);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-8">
        <h1 className="mb-4 text-xl font-extrabold sm:text-2xl">جستجو</h1>
        <SearchBar initial={q} />
      </div>

      {!q ? (
        <div className="py-16 text-center">
          <p className="text-base font-medium">دنبال چه فیلم یا سریالی هستی؟</p>
          <p className="mt-1 text-sm text-muted-foreground">می‌توانی از پیشنهادهای زیر شروع کنی</p>
          <div className="mt-5 flex flex-wrap justify-center gap-2">
            {SUGGESTIONS.map((s) => (
              <Link
                key={s}
                href={`/search?q=${encodeURIComponent(s)}`}
                className="rounded-full border border-border bg-secondary/50 px-4 py-1.5 text-sm transition hover:border-brand/50 hover:text-brand"
              >
                {s}
              </Link>
            ))}
          </div>
        </div>
      ) : (
        <>
          <p className="mb-4 text-sm text-muted-foreground">
            نتایج جستجو برای «<span className="text-foreground">{q}</span>» • صفحه {toFa(page)}
          </p>
          <SearchResultsPage query={q} page={page} />
        </>
      )}
    </div>
  );
}

async function SearchResultsPage({ query, page }: { query: string; page: number }) {
  let data;
  try {
    data = await searchAll(query, page);
  } catch {
    data = null;
  }

  if (!data || data.results.length === 0) {
    return (
      <div className="py-24 text-center">
        <p className="text-base font-medium">نتیجه‌ای یافت نشد</p>
        <p className="mt-1 text-sm text-muted-foreground">عبارت دیگری را امتحان کن.</p>
      </div>
    );
  }

  return (
    <>
      <SearchResults items={data.results} totalResults={data.total_results} />
      <Pagination page={page} totalPages={data.total_pages} />
    </>
  );
}
