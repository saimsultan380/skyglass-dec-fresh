import {
  CalendarCheck,
  ClockCountdown,
  Devices,
  DownloadSimple,
  Headset,
  MonitorPlay,
  Sliders,
  SoccerBall,
  Television,
} from "@phosphor-icons/react/dist/ssr";
import { Button } from "@/components/Button";
import { Container } from "@/components/Container";
import { Pane } from "@/components/Pane";
import { Section } from "@/components/Section";
import { SectionHeader } from "@/components/SectionHeader";
import { OVERVIEW_CONTENT } from "@/lib/content";
import { PLACEHOLDERS } from "@/lib/placeholders";
import { SPECTRUM, SPECTRUM_ORDER } from "@/styles/tokens";

const EXPECTATION_ICONS = [
  Television,
  SoccerBall,
  MonitorPlay,
  CalendarCheck,
  Sliders,
  DownloadSimple,
  Devices,
  ClockCountdown,
  Headset,
] as const;

export function OverviewSection() {
  return (
    <Section id="overview" surface="white">
      <Container>
        <SectionHeader
          index={OVERVIEW_CONTENT.index}
          label={OVERVIEW_CONTENT.sectionLabel}
          spectrum="orange"
        />

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            <h2 className="font-display text-[clamp(1.55rem,2.4vw,2.2rem)] font-semibold leading-[1.12] tracking-[-0.025em] text-ink">
              Understanding{" "}
              <strong className="font-extrabold text-logo-gradient">
                Sky Glass
              </strong>{" "}
              IPTV: Your Sky Glass IPTV Player Provider in the UK
            </h2>

            <p className="mt-5 max-w-[60ch] text-[16px] md:text-[17px] leading-[1.65] text-ink-2">
              {OVERVIEW_CONTENT.intro}
            </p>

            <p className="mt-4 max-w-[60ch] text-[16px] leading-[1.65] text-ink-2">
              {OVERVIEW_CONTENT.closing}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Button href={PLACEHOLDERS.supportHref} variant="primary">
                {OVERVIEW_CONTENT.primaryCta}
              </Button>
              <Button href={PLACEHOLDERS.supportHref} variant="link">
                {OVERVIEW_CONTENT.secondaryCta}
              </Button>
            </div>
          </div>

          <div className="lg:col-span-7">
            <Pane
              surface="white"
              breakLabel={OVERVIEW_CONTENT.listHeading}
              className="p-6 sm:p-8 shadow-card-hover"
            >
              <ul className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 md:grid-cols-3">
                {OVERVIEW_CONTENT.expectations.map((item, idx) => {
                  const Icon = EXPECTATION_ICONS[idx] ?? Television;
                  const color = SPECTRUM[SPECTRUM_ORDER[idx % SPECTRUM_ORDER.length]];
                  return (
                    <li
                      key={item}
                      className="flex flex-col justify-between rounded-[16px] border border-line bg-tint/45 p-4 transition-colors duration-200 hover:border-ink/30 hover:bg-tint"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <Icon
                          weight="light"
                          size={22}
                          aria-hidden="true"
                          style={{ color }}
                        />
                        <span
                          className="font-mono-label font-semibold"
                          style={{ color }}
                        >
                          {String(idx + 1).padStart(2, "0")}
                        </span>
                      </div>
                      <span className="mt-4 text-[14px] font-semibold leading-snug text-ink">
                        {item}
                      </span>
                    </li>
                  );
                })}
              </ul>
            </Pane>
          </div>
        </div>
      </Container>
    </Section>
  );
}
