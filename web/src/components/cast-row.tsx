import Image from "next/image";
import { profileUrl } from "@/lib/tmdb";
import type { CastMember } from "@/lib/types";
import { ScrollRow } from "@/components/scroll-row";

export function CastRow({ cast }: { cast: CastMember[] }) {
  if (!cast.length) return null;
  const top = cast.slice(0, 15);
  return (
    <ScrollRow>
      {top.map((person) => {
        const img = profileUrl(person.profile_path, "w185");
        return (
          <div key={person.id} className="w-20 shrink-0 text-center sm:w-24">
            <div className="relative mx-auto aspect-[3/4] w-full overflow-hidden rounded-xl bg-muted">
              {img ? (
                <Image
                  src={img}
                  alt={person.name}
                  fill
                  sizes="96px"
                  className="object-cover"
                />
              ) : (
                <div className="flex size-full items-center justify-center text-[9px] text-muted-foreground">
                  {person.name.slice(0, 2)}
                </div>
              )}
            </div>
            <p className="mt-2 line-clamp-1 text-xs font-medium">{person.name}</p>
            {person.character && (
              <p className="mt-0.5 line-clamp-1 text-[11px] text-muted-foreground">
                {person.character}
              </p>
            )}
          </div>
        );
      })}
    </ScrollRow>
  );
}
