import { Skeleton } from "@/components/ui/skeleton";

function Row() {
  return (
    <div className="space-y-3">
      <Skeleton className="h-6 w-44" />
      <div className="flex gap-3">
        {Array.from({ length: 6 }).map((_, i) => (
          <Skeleton key={i} className="aspect-[2/3] w-36 shrink-0 rounded-xl sm:w-44" />
        ))}
      </div>
    </div>
  );
}

export default function Loading() {
  return (
    <div className="mx-auto max-w-7xl space-y-10 px-4 py-6 sm:px-6 lg:px-8">
      <Skeleton className="aspect-[16/9] w-full rounded-2xl" />
      <Row />
      <Row />
      <Row />
    </div>
  );
}
