import type { ReactNode } from "react";

import SectionHeading from "@/components/SectionHeading";
import SectionImage from "@/components/SectionImage";
import { cn } from "@/lib/utils";

interface ImageTextSectionProps {
  id: string;
  badge: string;
  title: string;
  highlight: string;
  image: { src: string; alt: string; width: number; height: number };
  className?: string;
  children: ReactNode;
}

/**
 * Rubric layout: title first, then the illustration, then the text, so the
 * image always sits under the heading and before the presentation copy
 * (stacked on mobile, side by side from `lg`).
 */
const ImageTextSection = ({
  id,
  badge,
  title,
  highlight,
  image,
  className,
  children,
}: ImageTextSectionProps) => (
  <section id={id} className={cn("section-padding", className)}>
    <div className="section-container space-y-10 lg:space-y-14">
      <SectionHeading badge={badge} title={title} highlight={highlight} align="left" />

      <div className="grid gap-10 lg:grid-cols-2 lg:items-start lg:gap-14">
        <SectionImage {...image} />
        <div className="space-y-6">{children}</div>
      </div>
    </div>
  </section>
);

export const SectionParagraphs = ({ paragraphs }: { paragraphs: readonly string[] }) => (
  <div className="space-y-4">
    {paragraphs.map((paragraph) => (
      <p key={paragraph} className="text-lg leading-relaxed text-muted-foreground/90">
        {paragraph}
      </p>
    ))}
  </div>
);

export default ImageTextSection;
