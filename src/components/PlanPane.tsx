"use client";

import { Check } from "@phosphor-icons/react";
import { AnimatePresence, motion } from "framer-motion";
import { type PricingPlan, type PricingTier } from "@/lib/content";
import { PLACEHOLDERS } from "@/lib/placeholders";
import { Button } from "./Button";
import { Pane } from "./Pane";
import { SignatureFrame } from "./SignatureFrame";

interface PlanPaneProps {
  plan: PricingPlan;
  tier: PricingTier;
}

export function PlanPane({ plan, tier }: PlanPaneProps) {
  const inner = (
    <div className="flex h-full flex-col justify-between p-6 md:p-7 text-ink">
      <div>
        <div className="flex items-start justify-between gap-2 pb-4">
          <div>
            <h3 className="font-display text-lg font-bold tracking-tight text-ink">
              {plan.duration}
            </h3>
            <p className="mt-0.5 text-xs text-ink-2">{plan.durationSublabel}</p>
          </div>
          <span
            className={`rounded-full px-2.5 py-1 font-mono-label text-[10px] font-semibold shrink-0 ${
              plan.featured
                ? "bg-logo-gradient text-white"
                : "bg-tint border border-line text-ink-2"
            }`}
          >
            {plan.monthlyEquivalent}
          </span>
        </div>

        <div
          className={`rounded-[16px] border px-4 py-5 text-center ${
            plan.featured
              ? "border-purple/20 bg-purple-50/45"
              : "border-line bg-tint/60"
          }`}
        >
          <span className="font-mono-label text-[10px] text-ink-2 block mb-1.5">
            {tier === "premium" ? "Premium" : "Standard"}
          </span>
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={`${tier}-${plan.totalPrice}`}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className={`font-display leading-none font-extrabold tracking-[-0.035em] ${
                plan.featured
                  ? "text-4xl md:text-[3.25rem] text-logo-gradient"
                  : "text-3xl md:text-[2.65rem] text-ink"
              }`}
            >
              {plan.totalPrice}
            </motion.div>
          </AnimatePresence>
          <span className="mt-2.5 inline-block rounded-full bg-bg border border-line px-3 py-0.5 text-[11px] font-medium text-ink-2">
            Best for: <strong className="text-ink">{plan.bestFor}</strong>
          </span>
        </div>

        <div className="pt-5">
          <span className="font-mono-label text-[10px] text-ink-2 block mb-3">
            Catalogue Categories
          </span>
          <ul className="space-y-2.5">
            {plan.features.map((feature) => (
              <li
                key={feature}
                className="flex items-start gap-2.5 text-[13.5px] leading-snug text-ink-2"
              >
                <Check
                  weight="bold"
                  size={15}
                  aria-hidden="true"
                  className={`mt-0.5 shrink-0 ${
                    plan.featured ? "text-purple" : "text-accent"
                  }`}
                />
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-7 pt-2">
        <Button
          href={PLACEHOLDERS.whatsappHref}
          variant={plan.featured ? "primary" : "outline"}
          className="w-full"
        >
          WhatsApp Us
        </Button>
      </div>
    </div>
  );

  if (plan.featured) {
    return (
      <div className="lg:-translate-y-2 transition-transform duration-300 hover:-translate-y-3 h-full">
        <SignatureFrame
          breakLabel="Best Value"
          surface="white"
          radius={24}
          className="h-full shadow-device"
        >
          {inner}
        </SignatureFrame>
      </div>
    );
  }

  return (
    <Pane
      surface="white"
      lift
      className="h-full hover:border-blue/35"
    >
      {inner}
    </Pane>
  );
}
