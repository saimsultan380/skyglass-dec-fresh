import {
  CalendarCheck,
  ClockCountdown,
  Devices,
  Storefront,
  TelevisionSimple,
  Wrench,
} from "@phosphor-icons/react/dist/ssr";
import { Container } from "@/components/Container";
import { Pane } from "@/components/Pane";
import { Section } from "@/components/Section";
import { SectionHeader } from "@/components/SectionHeader";
import { WHY_CHOOSE_CONTENT } from "@/lib/content";
import { SPECTRUM, SPECTRUM_FIELDS, SPECTRUM_ORDER } from "@/styles/tokens";

const REASON_SPANS: Record<number, string> = {
  0: "md:col-span-7",
  1: "md:col-span-5",
  2: "md:col-span-4",
  3: "md:col-span-8",
  4: "md:col-span-6",
  5: "md:col-span-6",
};

const REASON_ICONS = [
  TelevisionSimple,
  CalendarCheck,
  Devices,
  ClockCountdown,
  Wrench,
  Storefront,
] as const;

export function WhyChooseSection() {
  return (
    <Section id="why-choose" surface="white">
      <Container>
        <SectionHeader
          index={WHY_CHOOSE_CONTENT.index}
          label={WHY_CHOOSE_CONTENT.sectionLabel}
          spectrum="purple"
        />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-7">
            <h2 className="font-display text-[clamp(1.55rem,2.4vw,2.2rem)] font-semibold leading-[1.12] tracking-[-0.025em] text-ink">
              Why Choose Our{" "}
              <strong className="font-extrabold text-logo-gradient">
                Sky Glass IPTV
              </strong>{" "}
              Subscription in the UK?
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-[16px] leading-[1.65] text-ink-2">
              {WHY_CHOOSE_CONTENT.intro}
            </p>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-12">
          {WHY_CHOOSE_CONTENT.reasons.map((reason, idx) => {
            const Icon = REASON_ICONS[idx] ?? TelevisionSimple;
            const colorKey = SPECTRUM_ORDER[idx % SPECTRUM_ORDER.length];
            const color = SPECTRUM[colorKey];
            const field = SPECTRUM_FIELDS[colorKey];

            return (
              <Pane
                key={reason.title}
                surface="white"
                lift
                className={`p-6 md:p-7 hover:border-ink/30 ${
                  REASON_SPANS[idx] ?? "md:col-span-6"
                }`}
              >
                <div className="flex items-center justify-between gap-4 border-b border-line pb-4">
                  <span
                    style={{ backgroundColor: field }}
                    className="inline-flex h-11 w-11 items-center justify-center rounded-[12px]"
                  >
                    <Icon
                      weight="light"
                      size={24}
                      aria-hidden="true"
                      style={{ color }}
                    />
                  </span>
                  <span
                    className="font-mono-label font-semibold"
                    style={{ color }}
                  >
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                </div>

                <h3 className="mt-5 font-display text-lg md:text-xl font-bold tracking-tight text-ink">
                  {reason.title}
                </h3>
                <p className="mt-2.5 text-[15px] leading-relaxed text-ink-2">
                  {reason.description}
                </p>
              </Pane>
            );
          })}
        </div>
      </Container>
    </Section>
  );
}
