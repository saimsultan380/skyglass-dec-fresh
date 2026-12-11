import { Check } from "@phosphor-icons/react/dist/ssr";
import { Button } from "@/components/Button";
import { Container } from "@/components/Container";
import {
  LaptopFrame,
  ResellerDashboardScreen,
} from "@/components/DeviceFrames";
import { Pane } from "@/components/Pane";
import { Section } from "@/components/Section";
import { SectionHeader } from "@/components/SectionHeader";
import { RESELLER_CONTENT } from "@/lib/content";
import { PLACEHOLDERS } from "@/lib/placeholders";

export function ResellerSection() {
  return (
    <Section id="reseller" surface="white">
      <Container>
        <SectionHeader
          index={RESELLER_CONTENT.index}
          label={RESELLER_CONTENT.sectionLabel}
          spectrum="blue"
        />

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <h2 className="font-display text-[clamp(1.55rem,2.4vw,2.2rem)] font-semibold leading-[1.12] tracking-[-0.025em] text-ink">
              Start Your{" "}
              <strong className="font-extrabold text-logo-gradient">
                IPTV Reseller
              </strong>{" "}
              Business in the UK
            </h2>

            <p className="mt-5 max-w-[62ch] text-[17px] leading-[1.65] text-ink-2">
              {RESELLER_CONTENT.intro}
            </p>

            <h3 className="mt-8 font-display text-xl font-bold text-ink">
              {RESELLER_CONTENT.subheading}
            </h3>

            <ul className="mt-4 space-y-3">
              {RESELLER_CONTENT.bullets.map((bullet) => (
                <li
                  key={bullet}
                  className="flex items-center gap-3 rounded-[14px] border border-blue/15 bg-bg px-4 py-3 text-[15px] font-semibold text-ink"
                >
                  <Check
                    weight="bold"
                    size={18}
                    aria-hidden="true"
                    className="text-blue shrink-0"
                  />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>

            <p className="mt-5 text-[16px] leading-relaxed text-ink-2">
              {RESELLER_CONTENT.closing}
            </p>

            <Pane
              surface="tint"
              className="mt-7 flex flex-col items-start justify-between gap-3 p-4 sm:flex-row sm:flex-nowrap sm:items-center sm:p-5"
            >
              <span className="font-display text-base lg:text-[17px] font-bold text-ink whitespace-nowrap">
                {RESELLER_CONTENT.prompt}
              </span>
              <Button
                href={PLACEHOLDERS.resellerHref}
                variant="primary"
                className="px-4 sm:px-5 text-sm whitespace-nowrap shrink-0"
              >
                {RESELLER_CONTENT.cta}
              </Button>
            </Pane>
          </div>

          <div className="lg:col-span-6">
            <LaptopFrame className="w-full max-w-[580px] mx-auto">
              <ResellerDashboardScreen />
            </LaptopFrame>
          </div>
        </div>
      </Container>
    </Section>
  );
}
