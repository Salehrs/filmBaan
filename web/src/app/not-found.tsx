import Link from "next/link";
import { Compass } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-md flex-col items-center px-4 py-28 text-center">
      <div className="mb-4 flex size-14 items-center justify-center rounded-2xl bg-secondary text-brand">
        <Compass className="size-7" />
      </div>
      <p className="text-5xl font-black text-brand">۴۰۴</p>
      <h1 className="mt-3 text-lg font-bold">صفحه‌ای که دنبالش بودی پیدا نشد</h1>
      <p className="mt-2 text-sm text-muted-foreground">
        شاید آدرس تغییر کرده یا این محتوا حذف شده باشد.
      </p>
      <Button asChild className="mt-6">
        <Link href="/">بازگشت به خانه</Link>
      </Button>
    </div>
  );
}
