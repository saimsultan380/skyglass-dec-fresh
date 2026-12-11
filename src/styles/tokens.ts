export const SPECTRUM = {
  orange: "#FF7A1F",
  pink: "#FF2D78",
  purple: "#9B2FE3",
  blue: "#2F5BFF",
} as const;

export const SPECTRUM_FIELDS = {
  orange: "#FFF1E6",
  pink: "#FFE9F2",
  purple: "#F3E9FD",
  blue: "#E8EEFF",
} as const;

export type SpectrumKey = keyof typeof SPECTRUM;

export const SPECTRUM_ORDER: readonly SpectrumKey[] = [
  "orange",
  "pink",
  "purple",
  "blue",
] as const;

export const NEUTRALS = {
  bg: "#FFFFFF",
  tint: "#F6F6FB",
  tint2: "#EEEFF8",
  line: "#E3E4F0",
  ink: "#14163D",
  ink2: "#50546F",
  accent: "#2F5BFF",
  accentHover: "#2247D6",
  accentSoft: "#E8EEFF",
  onAccent: "#FFFFFF",
} as const;

export const MOTION = {
  introDuration: 1.15,
  revealDuration: 0.8,
  microDuration: 0.22,
  gsapEase: "power3.inOut",
  calmEase: [0.22, 1, 0.36, 1] as const,
} as const;

export const LAYOUT = {
  maxWidth: 1320,
  frameRadius: 28,
  paneRadius: 24,
  hairlineWidth: 1,
  signatureWidth: 1.5,
} as const;
