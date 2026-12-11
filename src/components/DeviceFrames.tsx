"use client";

import { type ReactNode } from "react";
import { SPECTRUM } from "@/styles/tokens";

const APP_TABS = [
  "Live Sports",
  "UK Live TV",
  "Movies",
  "On-Demand",
  "News",
  "Kids",
] as const;

const TILE_ROWS = [
  { label: "Premier League", category: "Live Sports", color: SPECTRUM.pink, bg: "bg-pink-50" },
  { label: "Sky Cinema", category: "Movies & Cinema", color: SPECTRUM.purple, bg: "bg-purple-50" },
  { label: "Box Sets", category: "On-Demand", color: SPECTRUM.blue, bg: "bg-blue-50" },
  { label: "Formula 1", category: "Live Sports", color: SPECTRUM.orange, bg: "bg-orange-50" },
] as const;

function StreamingAppUi({ compact = false }: { compact?: boolean }) {
  return (
    <div className="flex h-full flex-col justify-between bg-bg p-3.5 md:p-5 text-ink">
      {/* Top Bar */}
      <div className="flex items-center justify-between gap-3 border-b border-line pb-2.5">
        <div className="flex items-center gap-2">
          <span className="inline-block h-2.5 w-2.5 rounded-full bg-pink" />
          <span className="font-display text-xs md:text-sm font-extrabold tracking-tight">
            Sky Glass
          </span>
          <span className="font-mono-label text-[10px] text-ink-2">EPG</span>
        </div>

        <div className="hidden sm:flex items-center gap-1.5 overflow-hidden">
          {APP_TABS.slice(0, compact ? 3 : 5).map((tab, idx) => (
            <span
              key={tab}
              className={`rounded-full px-2.5 py-0.5 text-[10px] font-semibold ${
                idx === 0
                  ? "bg-ink text-white"
                  : "bg-tint text-ink-2"
              }`}
            >
              {tab}
            </span>
          ))}
        </div>

        <span className="inline-flex items-center gap-1.5 rounded-full bg-pink-50 px-2 py-0.5 font-mono-label text-[10px] font-semibold text-ink">
          <span className="h-1.5 w-1.5 rounded-full bg-pink" />
          Live
        </span>
      </div>

      {/* Featured Banner Tile */}
      <div className="my-3 rounded-[14px] bg-ink p-3.5 md:p-4 text-white">
        <div className="flex items-center justify-between gap-2">
          <span className="font-mono-label text-[10px] text-white/75">
            Live Sports · HD · 4K
          </span>
          <span className="rounded-full bg-orange px-2 py-0.5 font-mono-label text-[9px] font-bold text-ink">
            EPG
          </span>
        </div>
        <div className="mt-2 font-display text-sm md:text-lg font-bold tracking-tight">
          Live UK &amp; International TV
        </div>
        <div className="mt-2.5 h-1 w-full overflow-hidden rounded-full bg-white/15">
          <div className="h-full w-full rounded-full bg-blue animate-screen-progress" />
        </div>
      </div>

      {/* Animated Genre Tile Row */}
      <div className="overflow-hidden">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 animate-tile-drift">
          {TILE_ROWS.map((tile) => (
            <div
              key={tile.label}
              className={`rounded-[10px] border border-line/70 ${tile.bg} p-2.5`}
            >
              <span
                className="inline-block h-1.5 w-6 rounded-full"
                style={{ backgroundColor: tile.color }}
              />
              <div className="mt-2 font-display text-[11px] font-bold text-ink truncate">
                {tile.label}
              </div>
              <div className="text-[9px] text-ink-2 truncate">
                {tile.category}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function TvFrame({
  children,
  className = "",
}: {
  children?: ReactNode;
  className?: string;
}) {
  return (
    <div className={`flex flex-col items-center ${className}`}>
      <div className="w-full rounded-[24px] border-[6px] border-ink bg-ink p-1 shadow-device">
        <div className="aspect-[16/10] w-full overflow-hidden rounded-[18px] bg-bg">
          {children ?? <StreamingAppUi />}
        </div>
      </div>
      {/* Minimalist TV Stand */}
      <div aria-hidden="true" className="h-3.5 w-4 bg-ink/85" />
      <div
        aria-hidden="true"
        className="h-1.5 w-28 rounded-full bg-ink shadow-card-hover"
      />
    </div>
  );
}

export function PhoneFrame({
  children,
  className = "",
}: {
  children?: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`rounded-[28px] border-[5px] border-ink bg-ink p-1 shadow-device ${className}`}
    >
      <div className="mx-auto mb-1.5 mt-1 h-1 w-10 rounded-full bg-white/25" />
      <div className="aspect-[9/16] w-full overflow-hidden rounded-[22px] bg-bg">
        {children ?? (
          <div className="flex h-full flex-col justify-between p-3 text-ink">
            <div className="flex items-center justify-between border-b border-line pb-2">
              <span className="font-display text-xs font-extrabold">
                Sky Glass
              </span>
              <span className="h-2 w-2 rounded-full bg-blue" />
            </div>

            <div className="rounded-[12px] bg-blue-50 p-3">
              <span className="font-mono-label text-[9px] text-blue font-semibold">
                UK Live TV
              </span>
              <p className="mt-1 font-display text-xs font-bold text-ink">
                Live Sports &amp; Cinema
              </p>
              <div className="mt-2 h-1 w-full rounded-full bg-blue/20">
                <div className="h-1 w-3/4 rounded-full bg-blue" />
              </div>
            </div>

            <div className="space-y-1.5">
              {TILE_ROWS.slice(0, 3).map((tile) => (
                <div
                  key={tile.label}
                  className={`flex items-center justify-between rounded-[8px] ${tile.bg} px-2.5 py-2`}
                >
                  <span className="text-[11px] font-semibold text-ink">
                    {tile.label}
                  </span>
                  <span
                    className="h-2 w-2 rounded-full"
                    style={{ backgroundColor: tile.color }}
                  />
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export function TabletFrame({
  children,
  className = "",
}: {
  children?: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`rounded-[22px] border-[5px] border-ink bg-ink p-1 shadow-device ${className}`}
    >
      <div className="aspect-[4/3] w-full overflow-hidden rounded-[17px] bg-bg">
        {children ?? <StreamingAppUi compact />}
      </div>
    </div>
  );
}

export function LaptopFrame({
  children,
  className = "",
}: {
  children?: ReactNode;
  className?: string;
}) {
  return (
    <div className={`flex flex-col items-center ${className}`}>
      <div className="w-full rounded-t-[18px] border-[5px] border-ink bg-ink p-1 shadow-device">
        <div className="aspect-[16/10] w-full overflow-hidden rounded-[12px] bg-bg">
          {children ?? <StreamingAppUi compact />}
        </div>
      </div>
      <div
        aria-hidden="true"
        className="h-2.5 w-[106%] rounded-b-[10px] border-t border-white/15 bg-ink shadow-card-hover"
      />
    </div>
  );
}

const EPG_CHANNELS = [
  {
    name: "Live Sports",
    blocks: [
      { title: "Premier League", span: "col-span-5", bg: "bg-pink-50", dot: SPECTRUM.pink },
      { title: "Formula 1", span: "col-span-4", bg: "bg-orange-50", dot: SPECTRUM.orange },
      { title: "Cricket", span: "col-span-3", bg: "bg-blue-50", dot: SPECTRUM.blue },
    ],
  },
  {
    name: "UK Live TV",
    blocks: [
      { title: "BBC One · Drama", span: "col-span-4", bg: "bg-blue-50", dot: SPECTRUM.blue },
      { title: "ITV · Entertainment", span: "col-span-4", bg: "bg-purple-50", dot: SPECTRUM.purple },
      { title: "Channel 4", span: "col-span-4", bg: "bg-pink-50", dot: SPECTRUM.pink },
    ],
  },
  {
    name: "Movies & Cinema",
    blocks: [
      { title: "Action & Thriller", span: "col-span-6", bg: "bg-purple-50", dot: SPECTRUM.purple },
      { title: "Documentaries", span: "col-span-6", bg: "bg-orange-50", dot: SPECTRUM.orange },
    ],
  },
  {
    name: "Kids & Family",
    blocks: [
      { title: "CBeebies", span: "col-span-3", bg: "bg-orange-50", dot: SPECTRUM.orange },
      { title: "Cartoon Network", span: "col-span-5", bg: "bg-blue-50", dot: SPECTRUM.blue },
      { title: "Disney Channel", span: "col-span-4", bg: "bg-pink-50", dot: SPECTRUM.pink },
    ],
  },
] as const;

export function EpgStrip() {
  return (
    <div className="rounded-[18px] border border-line bg-bg p-4 md:p-5">
      <div className="flex items-center justify-between border-b border-line pb-3 mb-3">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-pink" />
          <span className="font-mono-label text-ink font-semibold">
            Electronic Programme Guide (EPG)
          </span>
        </div>
        <div className="hidden sm:flex items-center gap-6 font-mono-label text-ink-2">
          <span>20:00</span>
          <span>20:30</span>
          <span>21:00</span>
          <span>21:30</span>
        </div>
      </div>

      <div className="space-y-2.5">
        {EPG_CHANNELS.map((row) => (
          <div
            key={row.name}
            className="grid grid-cols-1 gap-2 sm:grid-cols-12 sm:items-center"
          >
            <div className="sm:col-span-3 font-display text-xs font-bold text-ink">
              {row.name}
            </div>
            <div className="sm:col-span-9 grid grid-cols-12 gap-1.5">
              {row.blocks.map((block) => (
                <div
                  key={block.title}
                  className={`${block.span} ${block.bg} flex items-center gap-1.5 rounded-[8px] px-2.5 py-2 text-[11px] font-semibold text-ink`}
                >
                  <span
                    className="h-1.5 w-1.5 rounded-full shrink-0"
                    style={{ backgroundColor: block.dot }}
                  />
                  <span className="truncate">{block.title}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-4 h-1 w-full overflow-hidden rounded-full bg-tint-2">
        <div className="h-full w-full rounded-full bg-pink animate-screen-progress" />
      </div>
    </div>
  );
}

export function DeviceLineup({ className = "" }: { className?: string }) {
  return (
    <div className={`relative pb-8 ${className}`}>
      <TvFrame className="w-full max-w-[540px] mx-auto" />

      {/* Overlapping Laptop bottom-left */}
      <div className="hidden sm:block absolute -bottom-2 left-0 w-[44%] max-w-[230px]">
        <LaptopFrame />
      </div>

      {/* Overlapping Tablet & Phone bottom-right */}
      <div className="hidden sm:flex items-end gap-2.5 absolute -bottom-2 right-0">
        <TabletFrame className="w-[140px]" />
        <PhoneFrame className="w-[78px]" />
      </div>
    </div>
  );
}

export function ResellerDashboardScreen() {
  return (
    <div className="flex h-full flex-col justify-between bg-bg p-4 md:p-5 text-ink">
      <div className="flex items-center justify-between border-b border-line pb-3">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-blue" />
          <span className="font-display text-xs md:text-sm font-bold">
            IPTV Reseller Panel
          </span>
        </div>
        <span className="rounded-full bg-blue-50 px-2.5 py-0.5 font-mono-label text-[10px] font-semibold text-blue">
          UK Reseller
        </span>
      </div>

      <div className="grid grid-cols-3 gap-2.5 my-3">
        <div className="rounded-[10px] bg-blue-50 p-2.5">
          <span className="font-mono-label text-[9px] text-ink-2 block">
            Credits
          </span>
          <span className="mt-1 block font-display text-sm font-extrabold text-blue">
            Flexible
          </span>
        </div>
        <div className="rounded-[10px] bg-purple-50 p-2.5">
          <span className="font-mono-label text-[9px] text-ink-2 block">
            Accounts
          </span>
          <span className="mt-1 block font-display text-sm font-extrabold text-purple">
            Activate
          </span>
        </div>
        <div className="rounded-[10px] bg-orange-50 p-2.5">
          <span className="font-mono-label text-[9px] text-ink-2 block">
            Support
          </span>
          <span className="mt-1 block font-display text-sm font-extrabold text-ink">
            UK Team
          </span>
        </div>
      </div>

      <div className="space-y-2 border-t border-line pt-3">
        {[
          { label: "Customer Subscriptions", state: "Manage", dot: SPECTRUM.blue },
          { label: "Reseller Credit Allocation", state: "Active", dot: SPECTRUM.purple },
          { label: "Account Activations", state: "Ready", dot: SPECTRUM.orange },
        ].map((row) => (
          <div
            key={row.label}
            className="flex items-center justify-between rounded-[8px] bg-tint px-3 py-1.5 text-[11px]"
          >
            <span className="font-medium text-ink">{row.label}</span>
            <span className="inline-flex items-center gap-1.5 font-mono-label text-[10px] text-ink-2">
              <span
                className="h-1.5 w-1.5 rounded-full"
                style={{ backgroundColor: row.dot }}
              />
              {row.state}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
