import { SPECTRUM, SPECTRUM_FIELDS, type SpectrumKey } from "@/styles/tokens";

interface SectionHeaderProps {
  index: string;
  label: string;
  spectrum?: SpectrumKey;
  onDark?: boolean;
  className?: string;
}

export function SectionHeader({
  index,
  label,
  spectrum = "blue",
  onDark = false,
  className = "",
}: SectionHeaderProps) {
  const color = SPECTRUM[spectrum];
  const field = SPECTRUM_FIELDS[spectrum];

  return (
    <div className={`mb-6 md:mb-8 ${className}`}>
      <span
        style={
          onDark
            ? { backgroundColor: "rgba(255,255,255,0.1)", borderColor: "rgba(255,255,255,0.18)" }
            : { backgroundColor: field, borderColor: `${color}33` }
        }
        className={`inline-flex items-center gap-2.5 rounded-full border px-3.5 py-1.5 ${
          onDark ? "text-white" : "text-ink"
        }`}
      >
        <span
          aria-hidden="true"
          className="inline-block h-2 w-2 rounded-full shrink-0"
          style={{ backgroundColor: color }}
        />
        <span className="font-mono-label font-semibold">{index}</span>
        <span
          aria-hidden="true"
          className={`h-3 w-px ${onDark ? "bg-white/25" : "bg-ink/15"}`}
        />
        <span
          className={`font-mono-label font-medium ${
            onDark ? "text-white/85" : "text-ink-2"
          }`}
        >
          {label}
        </span>
      </span>
    </div>
  );
}
