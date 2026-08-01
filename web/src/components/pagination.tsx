"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { toFa } from "@/lib/format";
import { Button } from "@/components/ui/button";

function PageButton({
  page,
  current,
  onPage,
}: {
  page: number;
  current: number;
  onPage: (p: number) => void;
}) {
  return (
    <button
      type="button"
      onClick={() => onPage(page)}
      className={cn(
        "flex size-9 items-center justify-center rounded-lg text-sm font-medium transition",
        page === current
          ? "bg-brand text-white"
          : "bg-secondary text-muted-foreground hover:text-foreground"
      )}
      aria-current={page === current ? "page" : undefined}
    >
      {toFa(page)}
    </button>
  );
}

export function Pagination({
  page,
  totalPages,
}: {
  page: number;
  totalPages: number;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  if (totalPages <= 1) return null;

  const onPage = (p: number) => {
    const params = new URLSearchParams(searchParams.toString());
    if (p <= 1) params.delete("page");
    else params.set("page", String(p));
    router.push(`${pathname}?${params.toString()}`);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const pages: number[] = [];
  const max = Math.min(totalPages, 500);
  const start = Math.max(1, page - 2);
  const end = Math.min(max, start + 4);
  for (let i = start; i <= end; i++) pages.push(i);

  return (
    <nav className="mt-8 flex items-center justify-center gap-1.5" aria-label="صفحه‌بندی">
      <Button
        variant="ghost"
        size="icon"
        className="size-9"
        onClick={() => onPage(Math.max(1, page - 1))}
        disabled={page <= 1}
        aria-label="صفحه قبل"
      >
        <ChevronRight className="size-4" />
      </Button>

      {start > 1 && (
        <>
          <PageButton page={1} current={page} onPage={onPage} />
          {start > 2 && <span className="px-1 text-muted-foreground">…</span>}
        </>
      )}

      {pages.map((p) => (
        <PageButton key={p} page={p} current={page} onPage={onPage} />
      ))}

      {end < max && (
        <>
          {end < max - 1 && <span className="px-1 text-muted-foreground">…</span>}
          <PageButton page={max} current={page} onPage={onPage} />
        </>
      )}

      <Button
        variant="ghost"
        size="icon"
        className="size-9"
        onClick={() => onPage(Math.min(max, page + 1))}
        disabled={page >= max}
        aria-label="صفحه بعد"
      >
        <ChevronLeft className="size-4" />
      </Button>
    </nav>
  );
}
