import Image from "next/image";
import { Button } from "@/components/Button";
import { Container } from "@/components/Container";
import { Section } from "@/components/Section";
import { SectionHeader } from "@/components/SectionHeader";
import { TRIAL_CONTENT } from "@/lib/content";
import { PLACEHOLDERS } from "@/lib/placeholders";

export function TrialSection() {
  return (
    <Section id="free-trial" surface="white">
      <Container>
        <SectionHeader
          index={TRIAL_CONTENT.index}
          label={TRIAL_CONTENT.sectionLabel}
          spectrum="orange"
        />

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <div className="font-display text-[clamp(3.75rem,7vw,5.5rem)] font-extrabold leading-[0.9] tracking-[-0.04em] text-logo-gradient">
              24h
            </div>

            <h2 className="mt-4 font-display text-[clamp(1.5rem,2.3vw,2.1rem)] font-semibold leading-[1.12] tracking-[-0.025em] text-ink">
              Try Sky Glass IPTV{" "}
              <strong className="font-extrabold text-logo-gradient">
                Free for 24 Hours
              </strong>{" "}
              Before You Subscribe
            </h2>

            <p className="mt-5 max-w-[60ch] text-[17px] leading-[1.65] text-ink-2">
              {TRIAL_CONTENT.body}
            </p>
            <p className="mt-3 text-base font-semibold text-ink">
              {TRIAL_CONTENT.subline}
            </p>

            <div className="mt-8">
              <Button href={PLACEHOLDERS.trialHref} variant="primary">
                {TRIAL_CONTENT.cta}
              </Button>
            </div>
          </div>

          <div className="lg:col-span-6 flex items-center justify-center">
            <Image
              src="/skyglass-free-trial-24h-section.png"
              alt="24 hour free trial on Sky Glass IPTV with live TV, sports, movies and device check"
              width={1200}
              height={820}
              className="w-full h-auto object-contain"
            />
          </div>
        </div>
      </Container>
    </Section>
  );
}
