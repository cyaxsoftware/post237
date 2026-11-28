import { images } from "@/lib/images.generated";

export type ImageName = keyof typeof images;

/** The official American Legion emblem: always shown whole (never cropped), on a plain panel. */
export const isEmblem = (name: string) => name === "legion-emblem";

/** The image name if its derivatives have been generated, otherwise undefined. */
export function findImage(name: string): ImageName | undefined {
  return Object.hasOwn(images, name) ? (name as ImageName) : undefined;
}

const srcset = (name: ImageName, ext: "avif" | "webp") =>
  images[name].widths.map((w) => `/images/${name}-${w}.${ext} ${w}w`).join(", ");

type Props = {
  name: ImageName;
  /** Empty string marks the image decorative. */
  alt: string;
  sizes: string;
  /** Above-the-fold images load eagerly with high priority; others lazy-load. */
  priority?: boolean;
  className?: string;
  /** Art-directed alternative for narrow screens, e.g. a phone crop. */
  narrow?: { name: ImageName; media: string; sizes: string };
};

/** Responsive AVIF/WebP image with declared dimensions, from the generated derivatives. */
export function Picture({ name, alt, sizes, priority = false, className, narrow }: Props) {
  const { width, height, widths } = images[name];
  const fallback = widths.find((w) => w >= 1200) ?? widths[widths.length - 1];
  return (
    <picture>
      {narrow && (
        <>
          <source type="image/avif" media={narrow.media} srcSet={srcset(narrow.name, "avif")} sizes={narrow.sizes} />
          <source type="image/webp" media={narrow.media} srcSet={srcset(narrow.name, "webp")} sizes={narrow.sizes} />
        </>
      )}
      <source type="image/avif" srcSet={srcset(name, "avif")} sizes={sizes} />
      <source type="image/webp" srcSet={srcset(name, "webp")} sizes={sizes} />
      <img
        src={`/images/${name}-${fallback}.webp`}
        alt={alt}
        width={width}
        height={height}
        className={className}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : undefined}
        decoding={priority ? "sync" : "async"}
      />
    </picture>
  );
}
