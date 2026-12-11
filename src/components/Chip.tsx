import { Check } from "@phosphor-icons/react/dist/ssr";
import { type ReactNode } from "react";
import { SPECTRUM, type SpectrumKey } from "@/styles/tokens";

interface ChipProps {
  children: ReactNode;
  spectrum?: SpectrumKey;
  withCheck?: boolean;
  tone?: "white" | "tint" | "orange-50" | "pink-50" | "purple-50" | "blue-50" | "navy";
  className?: string;
}

const TONE_CLASSES = {
  white: "bg-bg border-line text-ink",
  tint: "bg-tint border-line text-ink",
  "orange-50": "bg-orange-50 border-orange/25 text-ink",
  "pink-50": "bg-pink-50 border-pink/25 text-ink",
  "purple-50": "bg-purple-50 border-purple/25 text-ink",
  "blue-50": "bg-blue-50 border-blue/25 text-ink",
  navy: "bg-white/10 border-white/20 text-white",
} as const;

export function Chip({
  children,
  spectrum = "blue",
  withCheck = false,
  tone = "white",
  className = "",
}: ChipProps) {
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs md:text-[13px] font-medium ${TONE_CLASSES[tone]} ${className}`}
    >
      {withCheck ? (
        <Check
          weight="bold"
          size={14}
          aria-hidden="true"
          style={{ color: SPECTRUM[spectrum] }}
          className="shrink-0"
        />
      ) : (
        <span
          aria-hidden="true"
          className="inline-block h-2 w-2 rounded-full shrink-0"
          style={{ backgroundColor: SPECTRUM[spectrum] }}
        />
      )}
      <span>{children}</span>
    </span>
  );
}
