"use client";

import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { ensureGsapRegistered, gsap, prefersReducedMotion } from "@/lib/gsap";

interface SignatureFrameProps {
  children: ReactNode;
  breakLabel?: string;
  surface?: "white" | "tint" | "navy";
  radius?: 24 | 28;
  animateOnMount?: boolean;
  className?: string;
}

/**
 * The signature frame: a thin 1.5px rounded stroke with the 4-stop logo
 * spectrum gradient and an optional label breaking the top-left border edge.
 */
export function SignatureFrame({
  children,
  breakLabel,
  surface = "white",
  radius = 28,
  animateOnMount = false,
  className = "",
}: SignatureFrameProps) {
  const gradId = useId().replace(/:/g, "");
  const containerRef = useRef<HTMLDivElement>(null);
  const rectRef = useRef<SVGRectElement>(null);
  const [size, setSize] = useState<{ w: number; h: number }>({ w: 0, h: 0 });
  const hasAnimated = useRef(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const update = () => {
      setSize({
        w: container.clientWidth,
        h: container.clientHeight,
      });
    };

    update();
    const ro = new ResizeObserver(update);
    ro.observe(container);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    const rect = rectRef.current;
    const container = containerRef.current;
    if (!rect || !container || size.w === 0 || size.h === 0) return;
    if (hasAnimated.current || prefersReducedMotion()) return;

    ensureGsapRegistered();
    hasAnimated.current = true;

    const length = rect.getTotalLength();
    const ctx = gsap.context(() => {
      gsap.set(rect, {
        strokeDasharray: length,
        strokeDashoffset: length,
      });

      if (animateOnMount) {
        gsap.to(rect, {
          strokeDashoffset: 0,
          duration: 1.1,
          ease: "power3.inOut",
        });
      } else {
        gsap.to(rect, {
          strokeDashoffset: 0,
          duration: 1.1,
          ease: "power3.inOut",
          scrollTrigger: {
            trigger: container,
            start: "top 85%",
            once: true,
          },
        });
      }
    }, container);

    return () => ctx.revert();
  }, [animateOnMount, size.w, size.h]);

  const bgClass =
    surface === "navy"
      ? "bg-ink text-white"
      : surface === "tint"
        ? "bg-tint text-ink"
        : "bg-bg text-ink";

  const labelBg =
    surface === "navy"
      ? "bg-ink text-white border-white/20"
      : surface === "tint"
        ? "bg-tint text-ink border-line"
        : "bg-bg text-ink border-line";

  const w = Math.max(0, size.w - 1.5);
  const h = Math.max(0, size.h - 1.5);

  return (
    <div
      ref={containerRef}
      style={{ borderRadius: `${radius}px` }}
      className={`relative ${bgClass} ${breakLabel ? "sm:mt-3" : ""} ${className}`}
    >
      {size.w > 0 && size.h > 0 ? (
        <svg
          aria-hidden="true"
          width={size.w}
          height={size.h}
          viewBox={`0 0 ${size.w} ${size.h}`}
          className="pointer-events-none absolute inset-0 h-full w-full"
        >
          <defs>
            <linearGradient
              id={`sig-${gradId}`}
              x1="0%"
              y1="0%"
              x2="100%"
              y2="100%"
            >
              <stop offset="0%" stopColor="#FF7A1F" />
              <stop offset="36%" stopColor="#FF2D78" />
              <stop offset="68%" stopColor="#9B2FE3" />
              <stop offset="100%" stopColor="#2F5BFF" />
            </linearGradient>
          </defs>
          <rect
            ref={rectRef}
            x="0.75"
            y="0.75"
            width={w}
            height={h}
            rx={radius}
            ry={radius}
            fill="none"
            stroke={`url(#sig-${gradId})`}
            strokeWidth="1.5"
          />
        </svg>
      ) : null}

      {breakLabel ? (
        <span
          className={`hidden sm:inline-block absolute -top-3.5 left-6 z-20 max-w-[calc(100%-3rem)] rounded-full border px-3 py-1 ${labelBg} font-mono-label text-[11px] leading-snug font-semibold whitespace-normal`}
        >
          {breakLabel}
        </span>
      ) : null}

      <div className="relative z-10">{children}</div>
    </div>
  );
}
