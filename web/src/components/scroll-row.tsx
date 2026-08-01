"use client";

import { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

export function ScrollRow({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  const scroll = (dir: 1 | -1) => {
    if (!ref.current) return;
    const w = ref.current.clientWidth * 0.7;
    ref.current.scrollBy({ left: dir * w, behavior: "smooth" });
  };

  return (
    <div className={cn("group/scroll relative", className)}>
      <div
        ref={ref}
        className="flex gap-3 overflow-x-auto pb-2 sm:gap-4 no-scrollbar scroll-smooth"
      >
        {children}
      </div>

      <button
        type="button"
        onClick={() => scroll(-1)}
        aria-label="اسکرول به راست"
        className="absolute end-0 top-0 bottom-2 z-10 flex w-10 items-center justify-center rounded-s-lg bg-background/80 text-foreground opacity-0 backdrop-blur transition group-hover/scroll:opacity-100 hover:bg-background"
      >
        <ChevronRight className="size-5" />
      </button>
      <button
        type="button"
        onClick={() => scroll(1)}
        aria-label="اسکرول به چپ"
        className="absolute start-0 top-0 bottom-2 z-10 flex w-10 items-center justify-center rounded-e-lg bg-background/80 text-foreground opacity-0 backdrop-blur transition group-hover/scroll:opacity-100 hover:bg-background"
      >
        <ChevronLeft className="size-5" />
      </button>
    </div>
  );
}
