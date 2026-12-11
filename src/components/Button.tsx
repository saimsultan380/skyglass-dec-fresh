"use client";

import Link from "next/link";
import { ArrowRight } from "@phosphor-icons/react";
import { useRef, type MouseEvent, type ReactNode } from "react";
import { prefersReducedMotion } from "@/lib/gsap";

type ButtonVariant = "primary" | "outline" | "outline-dark" | "link";

interface ButtonProps {
  href: string;
  variant?: ButtonVariant;
  children: ReactNode;
  className?: string;
  external?: boolean;
  onClick?: () => void;
}

export function Button({
  href,
  variant = "primary",
  children,
  className = "",
  external = false,
  onClick,
}: ButtonProps) {
  const elRef = useRef<HTMLAnchorElement>(null);

  const handleMouseMove = (e: MouseEvent<HTMLAnchorElement>) => {
    if (variant === "link" || prefersReducedMotion()) return;
    const el = elRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.14;
    const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.14;
    el.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
  };

  const handleMouseLeave = () => {
    const el = elRef.current;
    if (el) el.style.transform = "";
  };

  const base =
    "group inline-flex items-center justify-center gap-2.5 font-sans text-sm md:text-[15px] font-semibold transition-[background-color,border-color,color,transform] duration-200 active:scale-[0.98] cursor-pointer";

  const variants: Record<ButtonVariant, string> = {
    primary:
      "min-h-[48px] px-6 py-3 rounded-[12px] bg-logo-gradient text-white hover:opacity-95 shadow-card-hover",
    outline:
      "min-h-[48px] px-6 py-3 rounded-[12px] bg-bg text-ink border border-line hover:border-ink hover:bg-tint",
    "outline-dark":
      "min-h-[48px] px-6 py-3 rounded-[12px] bg-transparent text-white border border-white/25 hover:border-white hover:bg-white/10",
    link:
      "min-h-[44px] py-2 text-accent hover:text-accent-hover relative after:absolute after:bottom-1.5 after:left-0 after:h-[1.5px] after:w-full after:bg-accent after:origin-left after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-200",
  };

  const content = (
    <>
      <span>{children}</span>
      <ArrowRight
        weight="light"
        size={18}
        aria-hidden="true"
        className="transition-transform duration-200 group-hover:translate-x-1 shrink-0"
      />
    </>
  );

  if (external || href.startsWith("http")) {
    return (
      <a
        ref={elRef}
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        onClick={onClick}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className={`${base} ${variants[variant]} ${className}`}
      >
        {content}
      </a>
    );
  }

  return (
    <Link
      ref={elRef}
      href={href}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`${base} ${variants[variant]} ${className}`}
    >
      {content}
    </Link>
  );
}
