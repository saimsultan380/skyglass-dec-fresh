import { type ReactNode } from "react";

export type SectionSurface =
  | "white"
  | "tint"
  | "navy"
  | "orange-50"
  | "pink-50"
  | "purple-50"
  | "blue-50";

interface SectionProps {
  id?: string;
  surface?: SectionSurface;
  children: ReactNode;
  className?: string;
  compact?: boolean;
}

const SURFACE_CLASSES: Record<SectionSurface, string> = {
  white: "bg-bg text-ink",
  tint: "bg-tint text-ink",
  navy: "bg-ink text-white",
  "orange-50": "bg-orange-50 text-ink",
  "pink-50": "bg-pink-50 text-ink",
  "purple-50": "bg-purple-50 text-ink",
  "blue-50": "bg-blue-50 text-ink",
};

export function Section({
  id,
  surface = "white",
  children,
  className = "",
  compact = false,
}: SectionProps) {
  const padClass = compact
    ? "py-16 md:py-24"
    : "py-[72px] md:py-[128px]";

  return (
    <section
      id={id}
      className={`${SURFACE_CLASSES[surface]} ${padClass} ${className}`}
    >
      {children}
    </section>
  );
}
