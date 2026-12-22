import Image from "next/image";
import { existsSync } from "node:fs";
import path from "node:path";

// sizes: how wide the photo shows, so next/image serves a small file on phones. eager: above the fold.
type Props = { src: string; alt: string; className?: string; label?: string; mono?: boolean; sizes?: string; eager?: boolean };

// Server component: renders the photo when the file is in /public, otherwise a
// hatched paper placeholder that names the file to drop in.
export function hasImage(src: string) {
  return existsSync(path.join(process.cwd(), "public", src));
}

const isDev = process.env.NODE_ENV !== "production";

export default function Photo({ src, alt, className = "", label, mono = false, sizes = "(min-width: 768px) 33vw, 100vw", eager = false }: Props) {
  const exists = hasImage(src);
  if (exists) {
    return <Image src={src} alt={alt} fill sizes={sizes} loading={eager ? "eager" : "lazy"} fetchPriority={eager ? "high" : undefined} className={`${className} ${mono ? "grayscale" : ""}`} />;
  }
  return (
    <div className={`ph-hatch relative h-full w-full ${className}`} role="img" aria-label={`${alt} (photo coming soon)`}>
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 px-3 text-center font-mono text-[10px] tracking-[0.14em] text-graphite">
        <span className="h-5 w-5 rounded-full border border-line-strong" />
        {/* file paths are a dev hint only; visitors just see the label */}
        <span className="break-all">{isDev ? `${label ?? "PHOTO"} · ${src}` : (label ?? "photo soon")}</span>
      </div>
    </div>
  );
}
