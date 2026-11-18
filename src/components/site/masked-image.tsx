import { cn } from "@/lib/utils";
import type { MaskShape } from "@/lib/site";

/**
 * Every mask in the design system must resolve to a class. A missing entry
 * silently renders an unmasked rectangle, so the map is typed against
 * MaskShape — adding a shape to the type without a class now fails the build.
 */
const maskClasses: Record<MaskShape, string> = {
  arch: "mask-arch",
  arc: "mask-arch",
  blob: "mask-blob",
  pill: "mask-pill",
  drop: "mask-drop",
  tile: "mask-tile",
  none: "rounded-3xl",
};

export type { MaskShape };

/**
 * Image with a geometric mask — arches, blobs, drops and cut-corner tiles
 * give the site its modular, neo-brutalist rhythm.
 *
 * `width`/`height` should match the intrinsic pixel size of the source asset
 * so the browser can reserve the right box before the image decodes.
 */
export function MaskedImage({
  src,
  alt,
  mask = "arch",
  className,
  imgClassName,
  width,
  height,
  eager = false,
  sizes,
}: {
  src: string;
  alt: string;
  mask?: MaskShape;
  className?: string;
  imgClassName?: string;
  width?: number;
  height?: number;
  eager?: boolean;
  sizes?: string;
}) {
  return (
    <div className={cn("overflow-hidden", maskClasses[mask], className)}>
      <img
        src={src}
        alt={alt}
        width={width}
        height={height}
        loading={eager ? "eager" : "lazy"}
        fetchPriority={eager ? "high" : "auto"}
        sizes={sizes}
        decoding="async"
        className={cn("h-full w-full object-cover", imgClassName)}
      />
    </div>
  );
}
