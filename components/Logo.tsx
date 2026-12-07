import { asset } from "@/lib/asset";

/** Square logo tile. Plain <img> because the site is a static export. */
export function Logo({ src, alt, size = 48 }: { src: string; alt: string; size?: number }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={asset(src)}
      alt={alt}
      width={size}
      height={size}
      loading="lazy"
      decoding="async"
      className="shrink-0 rounded-xl border border-line bg-card object-contain p-1.5"
      style={{ width: size, height: size }}
    />
  );
}
