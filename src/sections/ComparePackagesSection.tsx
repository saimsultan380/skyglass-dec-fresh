"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/Button";
import { Container } from "@/components/Container";
import { Pane } from "@/components/Pane";
import { Section } from "@/components/Section";
import { SectionHeader } from "@/components/SectionHeader";
import { PRICING_CONTENT, type PricingTier } from "@/lib/content";
import { PLACEHOLDERS } from "@/lib/placeholders";

export function ComparePackagesSection() {
  const [tier, setTier] = useState<PricingTier>("standard");
  const activePlans = PRICING_CONTENT.plansByTier[tier];
  const tierMeta = PRICING_CONTENT.tierLabels[tier];

  return (
    <Section id="compare-packages" surface="white">
      <Container>
        <SectionHeader
          index="04"
          label="Package Comparison"
          spectrum="blue"
        />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start mb-10">
          <div className="lg:col-span-7">
            <h2 className="font-display text-[clamp(1.55rem,2.4vw,2.2rem)] font-semibold leading-[1.12] tracking-[-0.025em] text-ink">
              Compare Our{" "}
              <strong className="font-extrabold text-logo-gradient">
                IPTV Subscription
              </strong>{" "}
              Packages
            </h2>
          </div>

          <div className="lg:col-span-5 flex lg:justify-end">
            <div
              role="group"
              aria-label="Compare tier rates"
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
                    className={`relative min-h-[44px] min-w-[116px] rounded-[10px] px-4 py-2 text-sm font-semibold transition-colors cursor-pointer ${
                      isActive ? "text-white" : "text-ink-2 hover:text-ink"
                    }`}
                  >
                    {isActive ? (
                      <motion.span
                        layoutId="compare-tier-pill"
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
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
          <Pane
            surface="white"
            breakLabel={`${PRICING_CONTENT.tableTitle} · ${tierMeta.name}`}
            className="flex flex-col justify-between p-4 sm:p-6 md:p-8 lg:col-span-6 shadow-card-hover"
          >
            <div className="pt-1 sm:pt-2">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-line">
                    {PRICING_CONTENT.tableHeaders.map((header) => (
                      <th
                        key={header}
                        scope="col"
                        className="pb-3 pr-2 sm:pr-4 font-mono-label text-[10px] sm:text-[11px] tracking-[0.06em] sm:tracking-[0.14em] text-ink-2 font-medium align-bottom"
                      >
                        {header}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-line text-[12.5px] sm:text-[15px]">
                  {activePlans.map((plan) => (
                    <tr
                      key={plan.duration}
                      className={plan.featured ? "bg-purple-50/70" : ""}
                    >
                      <td className="py-3.5 pr-2 sm:pr-4 font-semibold text-ink">
                        {plan.duration}
                      </td>
                      <td className="py-3.5 pr-2 sm:pr-4 font-bold text-ink">
                        {plan.totalPrice}
                      </td>
                      <td className="py-3.5 pr-2 sm:pr-4 text-ink-2">
                        {plan.monthlyEquivalent}
                      </td>
                      <td className="py-3.5 text-ink-2">{plan.bestFor}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <p className="mt-5 border-t border-line pt-4 font-mono-label text-[10px] sm:text-[11px] text-ink-2">
              {tierMeta.heading} · {tierMeta.note}
            </p>
          </Pane>

          <Pane
            surface="purple-50"
            className="mt-3 flex flex-col justify-between p-6 md:p-8 lg:col-span-6"
          >
            <div>
              <span className="font-mono-label text-purple font-semibold block mb-2">
                12-Month Plan
              </span>
              <h3 className="font-display text-2xl font-bold tracking-tight text-ink">
                {PRICING_CONTENT.featuredCallout.heading}
              </h3>
              <p className="mt-4 text-[15px] leading-relaxed text-ink-2">
                {PRICING_CONTENT.featuredCallout.body}
              </p>
              <p className="mt-4 text-[15px] font-semibold text-ink">
                {PRICING_CONTENT.featuredCallout.closing}
              </p>
            </div>

            <div className="mt-6 flex flex-wrap sm:flex-nowrap items-center gap-3 pt-2">
              <Button
                href="#plans"
                variant="outline"
                className="px-4 sm:px-5 whitespace-nowrap"
              >
                {PRICING_CONTENT.primaryCta}
              </Button>
              <Button
                href={PLACEHOLDERS.whatsappHref}
                variant="primary"
                className="px-4 sm:px-5 whitespace-nowrap"
              >
                {PRICING_CONTENT.secondaryCta}
              </Button>
            </div>
          </Pane>
        </div>
      </Container>
    </Section>
  );
}
