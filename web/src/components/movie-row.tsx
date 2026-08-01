import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import type { MediaType, MovieResult } from "@/lib/types";
import { MovieCard } from "@/components/movie-card";
import { ScrollRow } from "@/components/scroll-row";

export function MovieRow({
  title,
  subtitle,
  items,
  mediaType,
  href,
  className,
}: {
  title: string;
  subtitle?: string;
  items: MovieResult[];
  mediaType: MediaType;
  href?: string;
  className?: string;
}) {
  if (items.length === 0) return null;
  return (
    <section className={className}>
      <div className="mb-3 flex items-end justify-between gap-3">
        <div>
          <h2 className="text-base font-bold sm:text-lg">{title}</h2>
          {subtitle ? <p className="mt-0.5 text-xs text-muted-foreground">{subtitle}</p> : null}
        </div>
        {href && (
          <Link
            href={href}
            className="group flex shrink-0 items-center gap-1 text-sm text-muted-foreground transition hover:text-brand"
          >
            مشاهده همه
            <ChevronLeft className="size-4 transition-transform group-hover:-translate-x-0.5" />
          </Link>
        )}
      </div>

      <ScrollRow>
        {items.map((item, i) => (
          <MovieCard
            key={`${mediaType}-${item.id}`}
            item={item}
            mediaType={mediaType}
            className="w-36 shrink-0 sm:w-40 lg:w-44"
            priority={i < 4}
          />
        ))}
      </ScrollRow>
    </section>
  );
}
