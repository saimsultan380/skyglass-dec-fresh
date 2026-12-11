import {
  CalendarCheck,
  ClockCountdown,
  FilmSlate,
  HardDrive,
  MonitorPlay,
  Popcorn,
  SoccerBall,
  Television,
  TelevisionSimple,
} from "@phosphor-icons/react/dist/ssr";
import { SPECTRUM, SPECTRUM_ORDER } from "@/styles/tokens";

const MARQUEE_ITEMS = [
  { label: "Live Sports", Icon: SoccerBall },
  { label: "UK Live TV Channels", Icon: Television },
  { label: "Movies & Cinema", Icon: FilmSlate },
  { label: "On-Demand Entertainment", Icon: Popcorn },
  { label: "Electronic Programme Guide (EPG)", Icon: CalendarCheck },
  { label: "Amazon Firestick", Icon: MonitorPlay },
  { label: "Samsung Smart TV", Icon: TelevisionSimple },
  { label: "LG Smart TV", Icon: TelevisionSimple },
  { label: "Android TV", Icon: Television },
  { label: "Apple TV", Icon: MonitorPlay },
  { label: "MAG Box", Icon: HardDrive },
  { label: "Formuler Box", Icon: HardDrive },
  { label: "24-Hour Free Trial", Icon: ClockCountdown },
] as const;

export function MarqueeSection() {
  return (
    <div
      aria-label="Supported categories and devices"
      className="group relative overflow-hidden border-y border-line bg-bg py-4"
    >
      <div className="flex w-max animate-marquee motion-reduce:w-full motion-reduce:flex-wrap motion-reduce:justify-center motion-reduce:gap-y-2">
        {[0, 1].map((dup) => (
          <div
            key={dup}
            aria-hidden={dup === 1}
            className={`flex shrink-0 items-center gap-6 px-3 ${
              dup === 1 ? "motion-reduce:hidden" : ""
            }`}
          >
            {MARQUEE_ITEMS.map(({ label, Icon }, idx) => {
              const colorKey = SPECTRUM_ORDER[idx % SPECTRUM_ORDER.length];
              return (
                <div
                  key={`${dup}-${label}`}
                  className="inline-flex items-center gap-2.5 shrink-0"
                >
                  <Icon
                    weight="light"
                    size={18}
                    aria-hidden="true"
                    style={{ color: SPECTRUM[colorKey] }}
                    className="shrink-0"
                  />
                  <span className="font-mono-label text-ink font-medium whitespace-nowrap">
                    {label}
                  </span>
                </div>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}
