"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function SearchBar({ initial }: { initial?: string }) {
  const router = useRouter();
  const [q, setQ] = useState(initial ?? "");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const query = q.trim();
    if (!query) return;
    router.push(`/search?q=${encodeURIComponent(query)}&page=1`);
  };

  return (
    <form onSubmit={submit} className="relative w-full">
      <Search className="absolute start-4 top-1/2 size-5 -translate-y-1/2 text-muted-foreground" />
      <Input
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder="نام فیلم یا سریال را بنویس..."
        className="h-12 rounded-2xl bg-card ps-12 text-base"
        autoFocus
      />
      <Button type="submit" className="absolute end-2 top-1/2 h-9 -translate-y-1/2 px-5">
        جستجو
      </Button>
    </form>
  );
}
