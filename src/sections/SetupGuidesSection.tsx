"use client";

import { useState } from "react";
import Image from "next/image";
import {
  Check,
  Copy,
  DeviceMobile,
  HardDrive,
  Laptop,
  MonitorPlay,
  Television,
} from "@phosphor-icons/react";
import { Container } from "@/components/Container";
import { Pane } from "@/components/Pane";
import { Section } from "@/components/Section";
import { SectionHeader } from "@/components/SectionHeader";
import { SETUP_CONTENT, type DeviceGuide } from "@/lib/content";
import { SPECTRUM, SPECTRUM_FIELDS, SPECTRUM_ORDER } from "@/styles/tokens";

const CATEGORIES = [
  "All",
  "Streaming Sticks",
  "Smart TVs",
  "Mobile & Apple",
  "Computers",
  "Set-Top Boxes",
] as const;

type CategoryFilter = (typeof CATEGORIES)[number];

function CategoryIcon({ category }: { category: DeviceGuide["category"] }) {
  switch (category) {
    case "Streaming Sticks":
      return <MonitorPlay weight="light" size={18} aria-hidden="true" />;
    case "Smart TVs":
      return <Television weight="light" size={18} aria-hidden="true" />;
    case "Mobile & Apple":
      return <DeviceMobile weight="light" size={18} aria-hidden="true" />;
    case "Computers":
      return <Laptop weight="light" size={18} aria-hidden="true" />;
    case "Set-Top Boxes":
      return <HardDrive weight="light" size={18} aria-hidden="true" />;
  }
}

function CompatibilityIcon({ index }: { index: number }) {
  // 0: Firestick, 1: Fire TV Cube, 16: Roku -> Streaming Sticks
  if (index === 0 || index === 1 || index === 16) {
    return <MonitorPlay weight="light" size={20} aria-hidden="true" />;
  }
  // 8: Android Phones, 9: iPhone & iPad -> Mobile
  if (index === 8 || index === 9) {
    return <DeviceMobile weight="light" size={20} aria-hidden="true" />;
  }
  // 11: Windows PC, 12: Mac -> Computers
  if (index === 11 || index === 12) {
    return <Laptop weight="light" size={20} aria-hidden="true" />;
  }
  // 13: MAG Box, 14: Enigma2, 15: Formuler Box -> Set-Top Boxes
  if (index >= 13 && index <= 15) {
    return <HardDrive weight="light" size={20} aria-hidden="true" />;
  }
  // 2..7, 10: Smart TVs & Apple TV
  return <Television weight="light" size={20} aria-hidden="true" />;
}

function GuideCard({ guide }: { guide: DeviceGuide }) {
  const [copied, setCopied] = useState(false);

  const copyCode = async () => {
    try {
      await navigator.clipboard.writeText(SETUP_CONTENT.firestickCode);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard unavailable
    }
  };

  return (
    <Pane surface="white" reveal={false} className="p-6 md:p-8 shadow-card-hover">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-line pb-5">
        <div>
          <div className="flex items-center gap-2 text-blue mb-1.5">
            <CategoryIcon category={guide.category} />
            <span className="font-mono-label font-semibold">
              {guide.sublabel ? guide.sublabel : guide.category}
            </span>
          </div>
          <h3 className="font-display text-2xl md:text-3xl font-bold tracking-tight text-ink">
            {guide.title}
          </h3>
        </div>

        {guide.number === 1 ? (
          <button
            type="button"
            onClick={copyCode}
            aria-label={`Copy Firestick Downloader code ${SETUP_CONTENT.firestickCode}`}
            className="flex items-center gap-3 rounded-[12px] border border-blue/30 bg-blue-50 px-4 py-2.5 text-left transition-colors hover:border-blue cursor-pointer"
          >
            <div>
              <span className="font-mono-label text-ink-2 block">
                Downloader Code
              </span>
              <span className="font-mono text-xl font-bold tracking-wider text-blue">
                {SETUP_CONTENT.firestickCode}
              </span>
            </div>
            <span className="flex h-9 w-9 items-center justify-center rounded-full border border-blue/25 bg-bg text-ink">
              {copied ? (
                <Check weight="bold" size={16} className="text-blue" />
              ) : (
                <Copy weight="light" size={16} />
              )}
            </span>
          </button>
        ) : null}
      </div>

      <div className="mt-6 grid grid-cols-1 gap-8 xl:grid-cols-12 xl:items-start">
        <div className="xl:col-span-7">
          <p className="text-[16px] leading-relaxed text-ink-2">
            {guide.intro}
          </p>

          <ol className="mt-6 space-y-4 border-l-2 border-blue/25 pl-5">
            {guide.steps.map((step, idx) => (
              <li
                key={step}
                className="relative flex items-start gap-3.5 text-[15px]"
              >
                <span
                  aria-hidden="true"
                  className="absolute -left-[26px] top-1.5 h-2.5 w-2.5 rounded-full bg-blue"
                />
                <span className="font-mono-label mt-1 shrink-0 font-bold text-blue">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <span className="leading-relaxed text-ink">{step}</span>
              </li>
            ))}
          </ol>

          {guide.importantNote ? (
            <div className="mt-6 rounded-[12px] border border-orange/30 bg-orange-50 p-4 text-sm leading-relaxed text-ink">
              {guide.importantNote}
            </div>
          ) : null}

          {guide.closingNote ? (
            <p className="mt-4 text-sm leading-relaxed text-ink-2">
              {guide.closingNote}
            </p>
          ) : null}
        </div>

        <div className="xl:col-span-5 flex items-center justify-center">
          <Image
            src="/skyglass-compatible-devices-download-guide.png"
            alt="Download Sky Glass IPTV on Smart TV, Firestick, mobile, tablet, laptop and set-top boxes"
            width={1200}
            height={820}
            className="w-full h-auto object-contain"
          />
        </div>
      </div>
    </Pane>
  );
}

export function SetupGuidesSection() {
  const [category, setCategory] = useState<CategoryFilter>("All");
  const [activeNumber, setActiveNumber] = useState<number>(1);
  const [showAll, setShowAll] = useState<boolean>(false);

  const filteredGuides =
    category === "All"
      ? SETUP_CONTENT.guides
      : SETUP_CONTENT.guides.filter((g) => g.category === category);

  const handleCategoryChange = (next: CategoryFilter) => {
    setCategory(next);
    const list =
      next === "All"
        ? SETUP_CONTENT.guides
        : SETUP_CONTENT.guides.filter((g) => g.category === next);
    if (list.length > 0 && !list.some((g) => g.number === activeNumber)) {
      setActiveNumber(list[0].number);
    }
  };

  return (
    <Section id="setup" surface="white">
      <Container>
        <SectionHeader
          index={SETUP_CONTENT.index}
          label={SETUP_CONTENT.sectionLabel}
          spectrum="blue"
        />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-7">
            <h2 className="font-display text-[clamp(1.55rem,2.4vw,2.2rem)] font-semibold leading-[1.12] tracking-[-0.025em] text-ink">
              Download{" "}
              <strong className="font-extrabold text-logo-gradient">
                Sky Glass IPTV
              </strong>{" "}
              on Any Compatible Device
            </h2>
          </div>
          <div className="lg:col-span-5 space-y-2.5 text-[16px] leading-[1.65] text-ink-2">
            {SETUP_CONTENT.intros.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </div>

        {/* Category Filter + View All Toggle */}
        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-b border-line pb-5">
          <div
            role="group"
            aria-label="Filter devices by category"
            className="flex flex-wrap gap-2"
          >
            {CATEGORIES.map((cat) => {
              const selected = category === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => handleCategoryChange(cat)}
                  className={`min-h-[44px] rounded-full border px-4 py-2 text-sm font-semibold transition-colors cursor-pointer ${
                    selected
                      ? "border-transparent bg-logo-gradient text-white"
                      : "border-line bg-bg text-ink-2 hover:border-ink hover:text-ink"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => setShowAll((prev) => !prev)}
            className="min-h-[44px] rounded-full border border-line bg-tint px-5 py-2 font-mono-label text-ink hover:border-ink cursor-pointer"
          >
            {showAll ? "Tabbed View" : "Show All 17 Guides"}
          </button>
        </div>

        {showAll ? (
          <div className="mt-8 space-y-8">
            {filteredGuides.map((guide) => (
              <GuideCard key={guide.number} guide={guide} />
            ))}
          </div>
        ) : (
          <div className="mt-8 space-y-6">
            {/* Large Device Chips as Tabs */}
            <div
              role="tablist"
              aria-label="Supported device setup guides"
              className="flex flex-wrap gap-2.5"
            >
              {filteredGuides.map((guide) => {
                const isActive = guide.number === activeNumber;
                return (
                  <button
                    key={guide.number}
                    type="button"
                    role="tab"
                    id={`device-tab-${guide.number}`}
                    aria-selected={isActive}
                    aria-controls={`device-panel-${guide.number}`}
                    onClick={() => setActiveNumber(guide.number)}
                    className={`inline-flex min-h-[44px] items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold transition-all cursor-pointer ${
                      isActive
                        ? "border-blue bg-blue-50 text-ink shadow-card-hover"
                        : "border-line bg-bg text-ink-2 hover:border-ink/40 hover:text-ink"
                    }`}
                  >
                    <CategoryIcon category={guide.category} />
                    <span>
                      {guide.number}. {guide.shortName}
                    </span>
                    {guide.number === 1 ? (
                      <span className="rounded-full bg-blue px-2 py-0.5 font-mono text-[11px] font-bold text-white">
                        {SETUP_CONTENT.firestickCode}
                      </span>
                    ) : null}
                  </button>
                );
              })}
            </div>

            <div>
              {SETUP_CONTENT.guides.map((guide) => {
                const isActive = guide.number === activeNumber;
                return (
                  <div
                    key={guide.number}
                    role="tabpanel"
                    id={`device-panel-${guide.number}`}
                    aria-labelledby={`device-tab-${guide.number}`}
                    hidden={!isActive}
                  >
                    <GuideCard guide={guide} />
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Compatible Devices Grid */}
        <div className="mt-16 border-t border-line pt-12">
          <div className="flex flex-wrap items-baseline justify-between gap-4 mb-8">
            <h3 className="font-display text-2xl md:text-3xl font-bold tracking-tight text-ink">
              {SETUP_CONTENT.compatibilityTitle}
            </h3>
            <span className="font-mono-label text-ink-2">
              {SETUP_CONTENT.compatibilityHeaders[0]} ·{" "}
              {SETUP_CONTENT.compatibilityHeaders[1]}
            </span>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {SETUP_CONTENT.compatibilityRows.map((row, idx) => {
              const colorKey = SPECTRUM_ORDER[idx % SPECTRUM_ORDER.length];
              const color = SPECTRUM[colorKey];
              const field = SPECTRUM_FIELDS[colorKey];

              return (
                <div
                  key={row.device}
                  className="flex items-start gap-4 rounded-[18px] border border-line bg-bg p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-ink/30 hover:shadow-card-hover"
                >
                  <span
                    style={{ backgroundColor: field, color }}
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[12px]"
                  >
                    <CompatibilityIcon index={idx} />
                  </span>
                  <div className="min-w-0">
                    <div className="font-display text-base font-bold leading-snug text-ink">
                      {row.device}
                    </div>
                    <div className="mt-1.5 text-sm leading-relaxed text-ink-2">
                      {row.players}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <p className="mt-6 rounded-[18px] border border-line bg-tint/50 p-5 text-sm leading-relaxed text-ink-2">
            {SETUP_CONTENT.rokuFootnote}
          </p>
        </div>
      </Container>
    </Section>
  );
}
