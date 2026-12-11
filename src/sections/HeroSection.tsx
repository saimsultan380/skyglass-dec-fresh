"use client";

import { useEffect, useRef, type MouseEvent } from "react";
import Image from "next/image";
import { Button } from "@/components/Button";
import { Chip } from "@/components/Chip";
import { Container } from "@/components/Container";
import { HERO_CONTENT } from "@/lib/content";
import { ensureGsapRegistered, gsap, prefersReducedMotion } from "@/lib/gsap";
import { PLACEHOLDERS } from "@/lib/placeholders";

export function HeroSection() {
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const tiltRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const headline = headlineRef.current;
    const stage = stageRef.current;
    if (prefersReducedMotion()) return;
    ensureGsapRegistered();

    const ctx = gsap.context(() => {
      if (headline) {
        const lines = headline.querySelectorAll("[data-hero-line]");
        gsap.fromTo(
          lines,
          { yPercent: 28, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.8,
            stagger: 0.1,
            delay: 0.2,
            ease: "power3.out",
          }
        );
      }

      if (stage) {
        gsap.fromTo(
          stage,
          { y: 24, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.85,
            delay: 0.25,
            ease: "power3.out",
          }
        );
      }
    });

    return () => ctx.revert();
  }, []);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const el = tiltRef.current;
    if (!el || prefersReducedMotion()) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    el.style.transform = `perspective(1200px) rotateY(${(x * 4).toFixed(2)}deg) rotateX(${(-y * 4).toFixed(2)}deg)`;
  };

  const handleMouseLeave = () => {
    const el = tiltRef.current;
    if (el) {
      el.style.transform = "perspective(1200px) rotateY(0deg) rotateX(0deg)";
    }
  };

  return (
    <section
      id="top"
      className="bg-bg min-h-[calc(100svh-84px)] flex items-center py-10 md:py-16 lg:py-20"
    >
      <Container>
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <div className="flex flex-wrap items-center gap-2 mb-6">
              <Chip spectrum="blue" tone="blue-50">
                Official Sky Glass IPTV UK
              </Chip>
              <Chip spectrum="orange" tone="orange-50">
                24-Hour Free Trial
              </Chip>
            </div>

            <h1
              ref={headlineRef}
              className="font-display text-[clamp(1.75rem,3.1vw,2.75rem)] leading-[1.08] tracking-[-0.03em] text-ink font-semibold"
            >
              <span data-hero-line className="block">
                Sky Glass{" "}
                <strong className="font-extrabold text-logo-gradient">
                  IPTV
                </strong>
                :
              </span>
              <span data-hero-line className="block">
                Buy #1 UK IPTV Subscription from Official Sky Glass IPTV
              </span>
            </h1>

            <p className="mt-5 font-display text-lg md:text-2xl font-semibold tracking-tight text-ink">
              {HERO_CONTENT.subheading}
            </p>

            <div className="mt-5 max-w-[60ch] space-y-3 text-[16px] md:text-[17px] leading-[1.65] text-ink-2">
              {HERO_CONTENT.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-8 grid grid-cols-2 gap-2.5 sm:flex sm:flex-wrap sm:items-center sm:gap-4">
              <Button
                href="#plans"
                variant="primary"
                className="w-full sm:w-auto px-3 sm:px-6 text-[11.5px] sm:text-[15px] whitespace-nowrap"
              >
                {HERO_CONTENT.primaryCta}
              </Button>
              <Button
                href={PLACEHOLDERS.trialHref}
                variant="outline"
                className="w-full sm:w-auto px-3 sm:px-6 text-[11.5px] sm:text-[15px] whitespace-nowrap"
              >
                {HERO_CONTENT.secondaryCta}
              </Button>
            </div>
          </div>

          <div
            ref={stageRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            className="lg:col-span-6 flex items-center justify-center"
          >
            <div
              ref={tiltRef}
              style={{
                transition: "transform 0.25s cubic-bezier(0.22, 1, 0.36, 1)",
              }}
              className="w-full"
            >
              <Image
                src="/skyglass-homepage-hero-light-with-favicon.png"
                alt="Sky Glass IPTV live TV, sports, movies, news, 24 hour trial, 4K, Fire TV, Smart TV, Android and iOS"
                width={1200}
                height={800}
                priority
                className="w-full h-auto object-contain"
              />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
