import Image from "next/image";
import { Button } from "@/components/Button";
import { Container } from "@/components/Container";
import { Section } from "@/components/Section";
import { SectionHeader } from "@/components/SectionHeader";
import { SignatureFrame } from "@/components/SignatureFrame";
import { FINAL_CTA_CONTENT } from "@/lib/content";
import { PLACEHOLDERS } from "@/lib/placeholders";

export function FinalCtaSection() {
  return (
    <Section id="get-started" surface="white">
      <Container>
        <SectionHeader
          index={FINAL_CTA_CONTENT.index}
          label={FINAL_CTA_CONTENT.sectionLabel}
          spectrum="blue"
        />

        <SignatureFrame
          surface="white"
          radius={28}
          className="p-6 sm:p-10 lg:p-14 shadow-device"
        >
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6">
              <h2 className="font-display text-[clamp(1.55rem,2.4vw,2.2rem)] font-semibold leading-[1.12] tracking-[-0.025em] text-ink">
                Ready to Experience Premium{" "}
                <strong className="font-extrabold text-logo-gradient">
                  Sky Glass IPTV
                </strong>{" "}
                in the UK?
              </h2>

              <p className="mt-5 max-w-[60ch] text-[17px] leading-[1.65] text-ink-2">
                {FINAL_CTA_CONTENT.body}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Button href={PLACEHOLDERS.trialHref} variant="primary">
                  {FINAL_CTA_CONTENT.primaryCta}
                </Button>
                <Button href="#plans" variant="outline">
                  {FINAL_CTA_CONTENT.secondaryCta}
                </Button>
              </div>

              <p className="mt-6 font-mono-label text-ink-2">
                {FINAL_CTA_CONTENT.microcopy}
              </p>
            </div>

            <div className="lg:col-span-6 flex items-center justify-center">
              <Image
                src="/skyglass-premium-plans-cta-section.png"
                alt="Sky Glass IPTV subscription plans, device compatibility and customer support"
                width={1200}
                height={820}
                className="w-full h-auto object-contain"
              />
            </div>
          </div>
        </SignatureFrame>
      </Container>
    </Section>
  );
}
