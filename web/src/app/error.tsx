"use client";

import { AlertTriangle } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="mx-auto flex max-w-md flex-col items-center px-4 py-28 text-center">
      <div className="mb-4 flex size-14 items-center justify-center rounded-2xl bg-destructive/15 text-destructive">
        <AlertTriangle className="size-7" />
      </div>
      <h1 className="text-lg font-bold">مشکلی پیش آمد</h1>
      <p className="mt-2 text-sm text-muted-foreground">
        داده‌های سرویس TheMovieDB در دسترس نبود. لطفاً دوباره تلاش کن.
        {error.message ? ` (${error.message})` : ""}
      </p>
      <Button onClick={reset} className="mt-5">
        تلاش دوباره
      </Button>
    </div>
  );
}
