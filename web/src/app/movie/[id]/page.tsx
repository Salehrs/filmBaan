import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getDetails } from "@/lib/tmdb";
import { hasCredentials } from "@/lib/tmdb-config";
import { mediaTitle } from "@/lib/format";
import { posterUrl } from "@/lib/tmdb";
import { MediaDetail } from "@/components/media-detail";
import { SetupNeeded } from "@/components/setup-needed";

type Props = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  try {
    const { id } = await params;
    const data = await getDetails("movie", id);
    return {
      title: mediaTitle(data),
      description: data.overview?.slice(0, 160),
      openGraph: {
        title: mediaTitle(data),
        description: data.overview?.slice(0, 160),
        images: posterUrl(data.poster_path, "w342") ?? undefined,
      },
    };
  } catch {
    return { title: "فیلم" };
  }
}

export default async function MovieDetailPage({ params }: Props) {
  if (!hasCredentials()) return <SetupNeeded />;

  const { id } = await params;
  let data;
  try {
    data = await getDetails("movie", id);
  } catch (err) {
    if (err instanceof Error && "status" in err && (err as { status: number }).status === 404) {
      notFound();
    }
    throw err;
  }

  return <MediaDetail data={data} mediaType="movie" />;
}
