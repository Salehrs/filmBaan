import Image from "next/image";

export function HeroBackdrop({
  backdrop,
  fallback,
}: {
  backdrop: string | null;
  fallback: string | null;
}) {
  if (backdrop) {
    return (
      <Image
        src={backdrop}
        alt=""
        fill
        priority
        sizes="100vw"
        className="object-cover object-center"
      />
    );
  }
  if (fallback) {
    return (
      <Image
        src={fallback}
        alt=""
        fill
        priority
        sizes="100vw"
        className="object-cover object-top"
      />
    );
  }
  return <div className="size-full bg-gradient-to-br from-brand/30 via-secondary to-muted" />;
}
