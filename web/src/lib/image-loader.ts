interface ImageLoaderProps {
  src: string;
  width: number;
  quality?: number;
}

export default function imageLoader({ src, width, quality }: ImageLoaderProps): string {
  const params = new URLSearchParams({ src, w: String(width) });
  if (quality) params.set("q", String(quality));
  return `/api/image-proxy?${params.toString()}`;
}
