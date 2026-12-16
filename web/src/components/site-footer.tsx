import Link from "next/link";
import { Clapperboard } from "lucide-react";

const COLUMNS = [
  {
    title: "دسترسی سریع",
    links: [
      { href: "/category/movie", label: "فیلم‌ها" },
      { href: "/category/tv", label: "سریال‌ها" },
      { href: "/categories", label: "دسته‌بندی‌ها" },
      { href: "/search", label: "جستجو" },
    ],
  },
  {
    title: "حساب کاربری",
    links: [
      { href: "/watchlist", label: "علاقه‌مندی‌ها" },
      { href: "/watchlist", label: "واچ‌لیست" },
    ],
  },
  {
    title: "درباره",
    links: [
      { href: "/search?sort=popularity.desc", label: "محبوب‌ترین‌ها" },
      { href: "/search?sort=vote_average.desc", label: "بالاترین امتیاز" },
      { href: "/search?sort=primary_release_date.desc", label: "جدیدترین‌ها" },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="mt-12 border-t border-border/60 bg-card/40">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <Link href="/" className="flex items-center gap-2">
              <span className="flex size-8 items-center justify-center rounded-lg bg-brand text-white">
                <Clapperboard className="size-4" />
              </span>
              <span className="text-lg font-extrabold">
                فیلم<span className="text-brand">بان</span>
              </span>
            </Link>
            <p className="mt-3 max-w-xs text-sm leading-6 text-muted-foreground">
              مرجع جستجو و کشف فیلم و سریال؛ داده‌ها از پایگاه TheMovieDB فراهم شده و صرفاً جهت
              آشنایی با محتوا نمایش داده می‌شوند.
            </p>
          </div>

          {COLUMNS.map((col) => (
            <div key={col.title}>
              <h3 className="mb-3 text-sm font-bold">{col.title}</h3>
              <ul className="space-y-2">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <Link
                      href={l.href}
                      className="text-sm text-muted-foreground transition hover:text-brand"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-border/60 pt-6 text-xs text-muted-foreground sm:flex-row">
          <p>© {new Date().getFullYear()} فیلم بان — ساخته‌شده با Next.js و Tailwind</p>
          <p className="flex items-center gap-1.5">
            منبع داده: TheMovieDB
          </p>
        </div>
      </div>
    </footer>
  );
}
