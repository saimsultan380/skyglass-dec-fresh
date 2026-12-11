"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Button } from "@/components/Button";
import { Container } from "@/components/Container";
import { Pane } from "@/components/Pane";
import { Section } from "@/components/Section";
import { SectionHeader } from "@/components/SectionHeader";
import { HOW_TO_BUY_CONTENT } from "@/lib/content";
import { ensureGsapRegistered, gsap, prefersReducedMotion, ScrollTrigger } from "@/lib/gsap";
import { PLACEHOLDERS } from "@/lib/placeholders";
import { SPECTRUM, SPECTRUM_FIELDS, SPECTRUM_ORDER } from "@/styles/tokens";

export function HowToBuySection() {
  const [activeStep, setActiveStep] = useState(0);
  const triggerWrapRef = useRef<HTMLDivElement>(null);
  const pinTargetRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const wrap = triggerWrapRef.current;
    const pinTarget = pinTargetRef.current;
    if (!wrap || !pinTarget || prefersReducedMotion()) return;
    ensureGsapRegistered();

    const mm = gsap.matchMedia();
    const stepNodes = wrap.querySelectorAll<HTMLElement>("[data-buy-step]");

    mm.add("(min-width: 1024px)", () => {
      const pinTrigger = ScrollTrigger.create({
        trigger: wrap,
        start: "top 120px",
        end: "bottom bottom",
        pin: pinTarget,
        pinSpacing: false,
      });

      const stepTriggers = Array.from(stepNodes).map((node, index) =>
        ScrollTrigger.create({
          trigger: node,
          start: "top 55%",
          end: "bottom 45%",
          onEnter: () => setActiveStep(index),
          onEnterBack: () => setActiveStep(index),
        })
      );

      return () => {
        pinTrigger.kill();
        stepTriggers.forEach((st) => st.kill());
      };
    });

    return () => {
      mm.revert();
    };
  }, []);

  return (
    <Section id="how-to-buy" surface="white">
      <Container>
        <SectionHeader
          index={HOW_TO_BUY_CONTENT.index}
          label={HOW_TO_BUY_CONTENT.sectionLabel}
          spectrum={SPECTRUM_ORDER[activeStep]}
        />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-7">
            <h2 className="font-display text-[clamp(1.55rem,2.4vw,2.2rem)] font-semibold leading-[1.12] tracking-[-0.025em] text-ink">
              How to Buy{" "}
              <strong className="font-extrabold text-logo-gradient">
                Sky Glass IPTV
              </strong>{" "}
              in 4 Simple Steps
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-[16px] leading-[1.65] text-ink-2">
              {HOW_TO_BUY_CONTENT.intro}
            </p>
          </div>
        </div>

        <div
          ref={triggerWrapRef}
          className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center"
        >
          <div className="space-y-4 lg:col-span-6">
            {HOW_TO_BUY_CONTENT.steps.map((step, idx) => {
              const colorKey = SPECTRUM_ORDER[idx];
              const color = SPECTRUM[colorKey];
              const field = SPECTRUM_FIELDS[colorKey];
              const isActive = idx === activeStep;

              return (
                <div
                  key={step.title}
                  data-buy-step
                  onMouseEnter={() => setActiveStep(idx)}
                  onClick={() => setActiveStep(idx)}
                >
                  <Pane
                    surface={isActive ? `${colorKey}-50` : "white"}
                    reveal={false}
                    className={`p-5 md:p-6 transition-all duration-300 cursor-pointer ${
                      isActive ? "shadow-card-hover" : "hover:border-ink/30"
                    }`}
                  >
                    <div className="flex items-start gap-4">
                      <span
                        style={{ backgroundColor: field, color }}
                        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[12px] font-display text-lg font-extrabold tracking-tight"
                      >
                        {String(idx + 1).padStart(2, "0")}
                      </span>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-2">
                          <h3 className="font-display text-lg md:text-xl font-bold tracking-tight text-ink">
                            {step.title}
                          </h3>
                          <span
                            aria-hidden="true"
                            className="inline-block h-2.5 w-2.5 rounded-full shrink-0 transition-transform duration-300"
                            style={{
                              backgroundColor: color,
                              transform: isActive ? "scale(1.2)" : "scale(0.85)",
                            }}
                          />
                        </div>
                        <p className="mt-2 text-[15px] leading-relaxed text-ink-2">
                          {step.description}
                        </p>
                      </div>
                    </div>
                  </Pane>
                </div>
              );
            })}
          </div>

          <div ref={pinTargetRef} className="lg:col-span-6 flex items-center justify-center">
            <Image
              src="/skyglass-device-setup-section.png"
              alt="How to buy and set up Sky Glass IPTV across Smart TV, Firestick, laptop, tablet and mobile"
              width={1200}
              height={820}
              className="w-full h-auto object-contain"
            />
          </div>
        </div>

        <Pane
          surface="tint"
          className="mt-10 flex flex-col items-start justify-between gap-6 p-6 md:flex-row md:items-center md:p-8"
        >
          <div>
            <h3 className="font-display text-xl md:text-2xl font-bold text-ink">
              {HOW_TO_BUY_CONTENT.closingPrompt}
            </h3>
            <p className="mt-1.5 text-[15px] text-ink-2">
              {HOW_TO_BUY_CONTENT.closingSubline}
            </p>
          </div>
          <Button href={PLACEHOLDERS.whatsappHref} variant="primary">
            {HOW_TO_BUY_CONTENT.cta}
          </Button>
        </Pane>
      </Container>
    </Section>
  );
}
