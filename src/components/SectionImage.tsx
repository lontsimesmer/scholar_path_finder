import { cn } from "@/lib/utils";

interface SectionImageProps {
  src: string;
  alt: string;
  /** Intrinsic size, used to reserve space and avoid layout shift. */
  width: number;
  height: number;
  className?: string;
}

/**
 * Full-width illustration that keeps the photo's own proportions
 * (no `object-cover` cropping) so people in the picture stay visible.
 */
const SectionImage = ({ src, alt, width, height, className }: SectionImageProps) => (
  <figure
    className={cn(
      "overflow-hidden rounded-[2rem] border border-border/40 bg-secondary/20 shadow-medium",
      className,
    )}
  >
    <img
      src={src}
      alt={alt}
      width={width}
      height={height}
      loading="lazy"
      decoding="async"
      className="block h-auto w-full"
    />
  </figure>
);

export default SectionImage;
