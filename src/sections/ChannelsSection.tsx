"use client";

import { useState } from "react";
import {
  FilmSlate,
  GlobeHemisphereWest,
  Newspaper,
  Popcorn,
  Smiley,
  SoccerBall,
  Television,
} from "@phosphor-icons/react";
import { Container } from "@/components/Container";
import { EpgStrip } from "@/components/DeviceFrames";
import { Pane } from "@/components/Pane";
import { Section } from "@/components/Section";
import { SectionHeader } from "@/components/SectionHeader";
import { CHANNELS_CONTENT } from "@/lib/content";
import { SPECTRUM } from "@/styles/tokens";

const TILE_CONFIG = [
  {
    span: "md:col-span-7",
    accent: SPECTRUM.pink,
    activeClass: "bg-pink-50 border-pink/30",
    hoverClass: "hover:bg-pink-50 hover:border-pink/30",
  },
  {
    span: "md:col-span-5",
    accent: SPECTRUM.blue,
    activeClass: "bg-blue-50 border-blue/30",
    hoverClass: "hover:bg-blue-50 hover:border-blue/30",
  },
  {
    span: "md:col-span-4",
    accent: SPECTRUM.purple,
    activeClass: "bg-purple-50 border-purple/30",
    hoverClass: "hover:bg-purple-50 hover:border-purple/30",
  },
  {
    span: "md:col-span-4",
    accent: SPECTRUM.orange,
    activeClass: "bg-orange-50 border-orange/30",
    hoverClass: "hover:bg-orange-50 hover:border-orange/30",
  },
  {
    span: "md:col-span-4",
    accent: SPECTRUM.blue,
    activeClass: "bg-blue-50 border-blue/30",
    hoverClass: "hover:bg-blue-50 hover:border-blue/30",
  },
  {
    span: "md:col-span-5",
    accent: SPECTRUM.orange,
    activeClass: "bg-orange-50 border-orange/30",
    hoverClass: "hover:bg-orange-50 hover:border-orange/30",
  },
  {
    span: "md:col-span-7",
    accent: SPECTRUM.purple,
    activeClass: "bg-purple-50 border-purple/30",
    hoverClass: "hover:bg-purple-50 hover:border-purple/30",
  },
] as const;

const CATEGORY_ICONS = [
  SoccerBall,
  Television,
  FilmSlate,
  Popcorn,
  Newspaper,
  Smiley,
  GlobeHemisphereWest,
] as const;

export function ChannelsSection() {
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);

  return (
    <Section id="channels" surface="white">
      <Container>
        <SectionHeader
          index={CHANNELS_CONTENT.index}
          label={CHANNELS_CONTENT.sectionLabel}
          spectrum="pink"
        />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-8">
            <h2 className="font-display text-[clamp(1.55rem,2.4vw,2.2rem)] font-semibold leading-[1.12] tracking-[-0.025em] text-ink">
              Explore{" "}
              <strong className="font-extrabold text-logo-gradient">
                Live Sports
              </strong>
              , TV Channels, Movies &amp; On-Demand Entertainment on Sky Glass
            </h2>
          </div>
          <div className="lg:col-span-4">
            <p className="text-[16px] leading-[1.65] text-ink-2">
              {CHANNELS_CONTENT.intro}
            </p>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-12">
          {CHANNELS_CONTENT.categories.map((cat, idx) => {
            const Icon = CATEGORY_ICONS[idx] ?? Television;
            const cfg = TILE_CONFIG[idx] ?? TILE_CONFIG[0];
            const isSelected = selectedIdx === idx;

            return (
              <div
                key={cat.title}
                onClick={() => setSelectedIdx(isSelected ? null : idx)}
                className={cfg.span}
              >
                <Pane
                  surface="white"
                  lift
                  className={`h-full p-6 md:p-8 cursor-pointer transition-colors duration-200 ${
                    isSelected ? cfg.activeClass : cfg.hoverClass
                  }`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <Icon
                        weight="light"
                        size={28}
                        aria-hidden="true"
                        style={{ color: cfg.accent }}
                      />
                      <h3 className="font-display text-xl md:text-2xl font-bold tracking-tight text-ink">
                        {cat.title}
                      </h3>
                    </div>
                    <span
                      className="font-mono-label font-semibold"
                      style={{ color: cfg.accent }}
                    >
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <p className="mt-4 text-[15px] md:text-base leading-relaxed text-ink-2">
                    {cat.items}
                  </p>
                </Pane>
              </div>
            );
          })}

          {/* Wide EPG Strip Showcase Tile */}
          <Pane surface="white" lift className="p-5 md:p-7 md:col-span-12">
            <EpgStrip />
          </Pane>
        </div>
      </Container>
    </Section>
  );
}
