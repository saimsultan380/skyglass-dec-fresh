import { Accordion } from "@/components/Accordion";
import { Button } from "@/components/Button";
import { Container } from "@/components/Container";
import { Section } from "@/components/Section";
import { SectionHeader } from "@/components/SectionHeader";
import { FAQ_CONTENT } from "@/lib/content";
import { PLACEHOLDERS } from "@/lib/placeholders";

export function FaqSection() {
  return (
    <Section id="faq" surface="white">
      <Container>
        <SectionHeader
          index={FAQ_CONTENT.index}
          label={FAQ_CONTENT.sectionLabel}
          spectrum="pink"
        />

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-4 lg:sticky lg:top-28">
            <h2 className="font-display text-[clamp(1.55rem,2.4vw,2.15rem)] font-semibold leading-[1.12] tracking-[-0.025em] text-ink">
              Frequently Asked{" "}
              <strong className="font-extrabold text-logo-gradient">
                Questions
              </strong>
            </h2>
            <p className="mt-4 text-[16px] leading-relaxed text-ink-2">
              14 answers covering plans, Firestick Downloader code 9557305,
              supported devices, channels, and UK reseller panels.
            </p>
            <div className="mt-7">
              <Button href={PLACEHOLDERS.supportHref} variant="outline">
                Get Help from Support
              </Button>
            </div>
          </div>

          <div className="lg:col-span-8">
            <Accordion items={FAQ_CONTENT.items} />
          </div>
        </div>
      </Container>
    </Section>
  );
}
