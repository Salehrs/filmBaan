"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Clapperboard, Heart, Menu, Search } from "lucide-react";
import { cn } from "@/lib/utils";
import { toFa } from "@/lib/format";
import { useWatchlist } from "@/hooks/use-watchlist";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";

const NAV = [
  { href: "/", label: "خانه" },
  { href: "/category/movie", label: "فیلم‌ها" },
  { href: "/category/tv", label: "سریال‌ها" },
  { href: "/categories", label: "دسته‌بندی‌ها" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const router = useRouter();
  const [q, setQ] = useState("");
  const [open, setOpen] = useState(false);
  const { favorites, watchlist } = useWatchlist();
  const savedCount = favorites.length + watchlist.length;

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const query = q.trim();
    if (!query) return;
    router.push(`/search?q=${encodeURIComponent(query)}`);
    setOpen(false);
  };

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-3 px-4 sm:px-6 lg:px-8">
        {/* mobile menu */}
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild>
            <Button variant="ghost" size="icon" className="lg:hidden" aria-label="منو">
              <Menu className="size-5" />
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="w-72 p-0">
            <SheetHeader className="border-b border-border px-4 py-4 text-start">
              <SheetTitle className="flex items-center gap-2 text-lg">
                <span className="flex size-8 items-center justify-center rounded-lg bg-brand text-white">
                  <Clapperboard className="size-4" />
                </span>
                فیلم بان
              </SheetTitle>
            </SheetHeader>
            <div className="space-y-1 p-4">
              <form onSubmit={submit} className="relative mb-3">
                <Search className="absolute start-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                  placeholder="جستجوی فیلم و سریال..."
                  className="pe-3 ps-9"
                />
              </form>
              {NAV.map((n) => (
                <Link
                  key={n.href}
                  href={n.href}
                  onClick={() => setOpen(false)}
                  className={cn(
                    "block rounded-lg px-3 py-2.5 text-sm font-medium transition hover:bg-secondary",
                    isActive(n.href) && "bg-secondary text-brand"
                  )}
                >
                  {n.label}
                </Link>
              ))}
              <Link
                href="/watchlist"
                onClick={() => setOpen(false)}
                className={cn(
                  "block rounded-lg px-3 py-2.5 text-sm font-medium transition hover:bg-secondary",
                  isActive("/watchlist") && "bg-secondary text-brand"
                )}
              >
                علاقه‌مندی‌ها و واچ‌لیست
              </Link>
            </div>
          </SheetContent>
        </Sheet>

        {/* logo */}
        <Link href="/" className="flex shrink-0 items-center gap-2">
          <span className="flex size-8 items-center justify-center rounded-lg bg-brand text-white">
            <Clapperboard className="size-4" />
          </span>
          <span className="text-lg font-extrabold tracking-tight">
            فیلم<span className="text-brand">بان</span>
          </span>
        </Link>

        {/* desktop nav */}
        <nav className="ms-4 hidden items-center gap-1 lg:flex">
          {NAV.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              className={cn(
                "rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground transition hover:bg-secondary hover:text-foreground",
                isActive(n.href) && "bg-secondary text-brand"
              )}
            >
              {n.label}
            </Link>
          ))}
        </nav>

        <div className="flex-1" />

        {/* desktop search */}
        <form onSubmit={submit} className="relative hidden w-64 md:block">
          <Search className="absolute start-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="جستجو..."
            className="h-9 rounded-full ps-9"
          />
        </form>

        <Link
          href="/watchlist"
          className="relative flex items-center gap-2 rounded-full px-3 py-2 text-sm font-medium transition hover:bg-secondary"
          aria-label="علاقه‌مندی‌ها"
        >
          <Heart className="size-5" />
          <span className="hidden sm:inline">واچ‌لیست</span>
          {savedCount > 0 && (
            <span className="absolute -end-0.5 -top-0.5 flex size-4.5 min-w-4.5 items-center justify-center rounded-full bg-brand px-1 text-[10px] font-bold text-white">
              {toFa(savedCount)}
            </span>
          )}
        </Link>
      </div>
    </header>
  );
}
