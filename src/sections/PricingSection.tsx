"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Container } from "@/components/Container";
import { PlanPane } from "@/components/PlanPane";
import { Section } from "@/components/Section";
import { SectionHeader } from "@/components/SectionHeader";
import { PRICING_CONTENT, type PricingTier } from "@/lib/content";

export function PricingSection() {
  const [tier, setTier] = useState<PricingTier>("standard");
  const activePlans = PRICING_CONTENT.plansByTier[tier];
  const tierMeta = PRICING_CONTENT.tierLabels[tier];

  return (
    <Section id="plans" surface="white">
      <Container>
        <SectionHeader
          index={PRICING_CONTENT.index}
          label={PRICING_CONTENT.sectionLabel}
          spectrum="purple"
        />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-7">
            <h2 className="font-display text-[clamp(1.55rem,2.4vw,2.2rem)] font-semibold leading-[1.12] tracking-[-0.025em] text-ink">
              Discounted{" "}
              <strong className="font-extrabold text-logo-gradient">
                Sky Glass IPTV
              </strong>{" "}
              Subscription Plans &amp; Packages
            </h2>
            <div className="mt-5 max-w-[64ch] space-y-2.5 text-[17px] leading-[1.65] text-ink-2">
              {PRICING_CONTENT.intros.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col items-start lg:items-end gap-3">
            <div
              role="group"
              aria-label="Select pricing tier"
              className="inline-flex rounded-[14px] border border-line bg-tint p-1.5"
            >
              {(["standard", "premium"] as const).map((option) => {
                const isActive = tier === option;
                return (
                  <button
                    key={option}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setTier(option)}
                    className={`relative min-h-[44px] min-w-[124px] rounded-[10px] px-5 py-2 text-sm font-semibold transition-colors cursor-pointer ${
                      isActive ? "text-white" : "text-ink-2 hover:text-ink"
                    }`}
                  >
                    {isActive ? (
                      <motion.span
                        layoutId="pricing-tier-pill"
                        transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                        className="absolute inset-0 rounded-[10px] bg-logo-gradient"
                      />
                    ) : null}
                    <span className="relative z-10">
                      {PRICING_CONTENT.tierLabels[option].name}
                    </span>
                  </button>
                );
              })}
            </div>
            <div className="lg:text-right">
              <p className="font-display text-lg font-bold text-ink">
                {tierMeta.heading}
              </p>
              <p className="text-xs text-ink-2">{tierMeta.note}</p>
            </div>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:items-stretch">
          {activePlans.map((plan) => (
            <PlanPane key={plan.duration} plan={plan} tier={tier} />
          ))}
        </div>
      </Container>
    </Section>
  );
}
