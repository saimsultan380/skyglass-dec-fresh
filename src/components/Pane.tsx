"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { ensureGsapRegistered, gsap, prefersReducedMotion } from "@/lib/gsap";

export type PaneSurface =
  | "white"
  | "tint"
  | "orange-50"
  | "pink-50"
  | "purple-50"
  | "blue-50"
  | "navy-card";

interface PaneProps {
  children: ReactNode;
  surface?: PaneSurface;
  breakLabel?: string;
  reveal?: boolean;
  lift?: boolean;
  className?: string;
}

const PANE_SURFACES: Record<PaneSurface, string> = {
  white: "bg-bg border-line text-ink",
  tint: "bg-tint border-line text-ink",
  "orange-50": "bg-orange-50 border-orange/20 text-ink",
  "pink-50": "bg-pink-50 border-pink/20 text-ink",
  "purple-50": "bg-purple-50 border-purple/20 text-ink",
  "blue-50": "bg-blue-50 border-blue/20 text-ink",
  "navy-card": "bg-white/[0.05] border-white/15 text-white",
};

export function Pane({
  children,
  surface = "white",
  breakLabel,
  reveal = true,
  lift = false,
  className = "",
}: PaneProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !reveal || prefersReducedMotion()) return;
    ensureGsapRegistered();

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        {
          y: 16,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          ease: "power3.out",
          scrollTrigger: {
            trigger: el,
            start: "top 88%",
            once: true,
          },
        }
      );
    }, el);

    return () => ctx.revert();
  }, [reveal]);

  const liftClass = lift
    ? "transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-1.5 hover:shadow-card-hover"
    : "";

  return (
    <div
      ref={ref}
      className={`relative rounded-pane border ${PANE_SURFACES[surface]} ${
        breakLabel ? "sm:mt-3" : ""
      } ${liftClass} ${className}`}
    >
      {breakLabel ? (
        <span className="hidden sm:inline-block absolute -top-3.5 left-6 z-10 max-w-[calc(100%-3rem)] rounded-full border border-line bg-bg px-3 py-1 font-mono-label text-[11px] leading-snug text-ink-2 whitespace-normal">
          {breakLabel}
        </span>
      ) : null}
      {children}
    </div>
  );
}
