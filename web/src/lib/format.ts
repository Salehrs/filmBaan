const FA_DIGITS = "۰۱۲۳۴۵۶۷۸۹";

export function toFa(input: string | number): string {
  return String(input).replace(/[0-9]/g, (d) => FA_DIGITS[Number(d)]);
}

export function formatVotes(count: number): string {
  if (!count) return "۰";
  if (count >= 1_000_000) return `${toFa((count / 1_000_000).toFixed(1))} میلیون`;
  if (count >= 1_000) return `${toFa((count / 1_000).toFixed(1))} هزار`;
  return toFa(count);
}

export function formatRating(vote?: number): string {
  if (vote === undefined || vote === null) return "—";
  return toFa(vote.toFixed(1));
}

export function formatRuntime(minutes?: number): string | null {
  if (!minutes) return null;
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  if (h === 0) return toFa(`${m} دقیقه`);
  if (m === 0) return toFa(`${h} ساعت`);
  return toFa(`${h} ساعت و ${m} دقیقه`);
}

export function formatDate(date?: string): string | null {
  if (!date) return null;
  const d = new Date(date);
  if (Number.isNaN(d.getTime())) return null;
  try {
    return new Intl.DateTimeFormat("fa-IR", { year: "numeric", month: "long", day: "numeric" }).format(d);
  } catch {
    return null;
  }
}

export function formatYear(date?: string): string | null {
  if (!date) return null;
  const m = date.match(/^(\d{4})/);
  if (m) return toFa(m[1]);
  return null;
}

export function mediaTitle(item: { title?: string; name?: string; original_title?: string; original_name?: string }): string {
  return item.title || item.name || item.original_title || item.original_name || "";
}
