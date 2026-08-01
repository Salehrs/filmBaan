import { KeyRound } from "lucide-react";

export function SetupNeeded() {
  return (
    <div className="mx-auto max-w-xl px-4 py-24 text-center">
      <div className="mx-auto mb-4 flex size-14 items-center justify-center rounded-2xl bg-brand/15 text-brand">
        <KeyRound className="size-7" />
      </div>
      <h1 className="text-xl font-bold">برای نمایش محتوا، کلید API را تنظیم کن</h1>
      <p className="mt-3 text-sm leading-6 text-muted-foreground">
        این سایت داده‌های خود را از TheMovieDB می‌گیرد. برای شروع:
      </p>
      <ol className="mt-4 space-y-2 text-start text-sm text-muted-foreground">
        <li className="flex gap-2">
          <span className="text-brand">۱.</span>
          <span>در <code className="rounded bg-secondary px-1.5 py-0.5">web/.env.local</code> مقدار <code className="rounded bg-secondary px-1.5 py-0.5">TMDB_ACCESS_TOKEN</code> یا <code className="rounded bg-secondary px-1.5 py-0.5">TMDB_API_KEY</code> را قرار بده.</span>
        </li>
        <li className="flex gap-2">
          <span className="text-brand">۲.</span>
          <span>کلید را از <a className="text-brand underline" href="https://www.themoviedb.org/settings/api" target="_blank" rel="noreferrer">themoviedb.org/settings/api</a> بگیر.</span>
        </li>
        <li className="flex gap-2">
          <span className="text-brand">۳.</span>
          <span>سرور را ری‌استارت کن: <code className="rounded bg-secondary px-1.5 py-0.5">npm run dev</code></span>
        </li>
      </ol>
    </div>
  );
}
