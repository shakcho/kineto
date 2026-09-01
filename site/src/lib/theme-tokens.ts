/* -------------------------------------------------------------------------------------------------
 * Theme Studio model.
 *
 * Every visual decision in kineto is a CSS variable, which is what makes a live editor possible at
 * all: write `--brand` on an element and everything beneath it re-skins, with no re-render and no
 * rebuild. This file holds the vocabulary — which variables are editable, what fonts are on offer,
 * and the presets — plus the HSL⇄hex conversion the color inputs need.
 *
 * Colors are stored the way kineto stores them: a bare `H S% L%` triple, so consumers can compose
 * them with alpha (`hsl(var(--brand) / 0.2)`). `<input type="color">` only speaks hex, hence the
 * conversion either side of the picker.
 * ----------------------------------------------------------------------------------------------- */

export interface ColorToken {
  /** The CSS custom property, e.g. `--brand`. */
  name: string;
  label: string;
}

export interface TokenGroup {
  id: string;
  label: string;
  tokens: ColorToken[];
}

export const TOKEN_GROUPS: TokenGroup[] = [
  {
    id: "core",
    label: "Core",
    tokens: [
      { name: "--brand", label: "Brand" },
      { name: "--brand-foreground", label: "On brand" },
      { name: "--background", label: "Background" },
      { name: "--foreground", label: "Foreground" },
      { name: "--primary", label: "Primary" },
      { name: "--primary-foreground", label: "On primary" },
    ],
  },
  {
    id: "surfaces",
    label: "Surfaces",
    tokens: [
      { name: "--card", label: "Card" },
      { name: "--card-foreground", label: "Card text" },
      { name: "--popover", label: "Popover" },
      { name: "--popover-foreground", label: "Popover text" },
      { name: "--secondary", label: "Secondary" },
      { name: "--secondary-foreground", label: "Secondary text" },
      { name: "--muted", label: "Muted" },
      { name: "--muted-foreground", label: "Muted text" },
      { name: "--accent", label: "Accent" },
      { name: "--accent-foreground", label: "Accent text" },
      { name: "--border", label: "Border" },
      { name: "--input", label: "Input border" },
      { name: "--ring", label: "Focus ring" },
      { name: "--shadow-color", label: "Shadow" },
    ],
  },
  {
    id: "semantic",
    label: "Semantic",
    tokens: [
      { name: "--success", label: "Success" },
      { name: "--success-foreground", label: "On success" },
      { name: "--warning", label: "Warning" },
      { name: "--warning-foreground", label: "On warning" },
      { name: "--destructive", label: "Destructive" },
      { name: "--destructive-foreground", label: "On destructive" },
    ],
  },
  {
    id: "gradient",
    label: "Gradient",
    tokens: [
      { name: "--gradient-from", label: "Gradient start" },
      { name: "--gradient-to", label: "Gradient end" },
    ],
  },
  {
    id: "data",
    label: "Data",
    tokens: [
      { name: "--chart-1", label: "Chart 1" },
      { name: "--chart-2", label: "Chart 2" },
      { name: "--chart-3", label: "Chart 3" },
      { name: "--chart-4", label: "Chart 4" },
      { name: "--chart-5", label: "Chart 5" },
    ],
  },
];

export const ALL_COLOR_TOKENS: ColorToken[] = TOKEN_GROUPS.flatMap((g) => g.tokens);

/* ---- fonts --------------------------------------------------------------------------------- */

export interface FontOption {
  id: string;
  label: string;
  /** The CSS value written into the target variable — always a `var(--font-*)` reference so the
   *  next/font-generated @font-face is used rather than a bare family name the browser may lack. */
  value: string;
  /** Rough classification, shown as a hint in the picker. */
  kind: "grotesque" | "serif" | "sans" | "mono";
}

/** Keep in sync with the font imports in site/src/app/layout.tsx. */
export const FONTS: Record<"display" | "body" | "mono", FontOption[]> = {
  display: [
    { id: "space-grotesk", label: "Space Grotesk", value: "var(--font-geo)", kind: "grotesque" },
    { id: "fraunces", label: "Fraunces", value: "var(--font-fraunces)", kind: "serif" },
    { id: "playfair", label: "Playfair Display", value: "var(--font-playfair)", kind: "serif" },
    { id: "instrument", label: "Instrument Serif", value: "var(--font-instrument)", kind: "serif" },
    { id: "outfit", label: "Outfit", value: "var(--font-outfit)", kind: "sans" },
    { id: "dm-sans", label: "DM Sans", value: "var(--font-dm-sans)", kind: "sans" },
  ],
  body: [
    { id: "inter", label: "Inter", value: "var(--font-inter)", kind: "sans" },
    { id: "manrope", label: "Manrope", value: "var(--font-manrope)", kind: "sans" },
    { id: "dm-sans", label: "DM Sans", value: "var(--font-dm-sans)", kind: "sans" },
    { id: "outfit", label: "Outfit", value: "var(--font-outfit)", kind: "sans" },
    { id: "space-grotesk", label: "Space Grotesk", value: "var(--font-geo)", kind: "grotesque" },
  ],
  mono: [
    { id: "jetbrains", label: "JetBrains Mono", value: "var(--font-jetbrains)", kind: "mono" },
    { id: "plex", label: "IBM Plex Mono", value: "var(--font-plex-mono)", kind: "mono" },
    { id: "space-mono", label: "Space Mono", value: "var(--font-space-mono)", kind: "mono" },
  ],
};

/** Semantic font slots written by the theme editor. The next/font source variables stay untouched. */
export const FONT_TARGETS = {
  display: ["--font-heading"],
  body: ["--font-body"],
  mono: ["--font-code"],
} as const;

/* ---- presets ------------------------------------------------------------------------------- */

export interface Preset {
  id: string;
  label: string;
  /** The character in one line — shown under the chips so the set reads as looks, not swatches. */
  note: string;
  swatch: string;
  /** The mode this look was designed in. Applying the preset switches the page to it. */
  mode: "light" | "dark";
  radius: string;
  /** FontOption ids, one per slot. */
  fonts: { display: string; body: string; mono: string };
  light: Record<string, string>;
  dark: Record<string, string>;
}

/**
 * A preset is a whole look, not a hue.
 *
 * The first version of this file derived every preset from one formula — accent hue in, tinted
 * neutrals out — and the result was five palettes that were unmistakably the same theme wearing
 * different colors. What actually separates real design languages is the stuff the formula can't
 * reach: corner radius, type, contrast, whether the page is light or dark, and how much of the
 * accent you are allowed to use. So each preset carries those too, and its native mode is
 * hand-authored rather than generated.
 *
 * The opposite mode IS derived (see `flip`), because ten hand-tuned palettes is more surface than
 * this earns — switching a light-native preset to dark gives you something coherent, not designed.
 */
interface PresetSpec extends Omit<Preset, "light" | "dark"> {
  /** Hand-authored tokens for `mode`. */
  tokens: Record<string, string>;
  /** Accent + neutral, used only to derive the non-native mode. */
  flip: { accent: [number, number, number]; neutral: [number, number] };
}

const SPECS: PresetSpec[] = [
  {
    id: "sila",
    label: "Sila",
    note: "White page, one deep indigo, pill corners",
    swatch: "#16166b",
    mode: "light",
    radius: "1.4rem",
    fonts: { display: "dm-sans", body: "dm-sans", mono: "plex" },
    flip: { accent: [240, 66, 62], neutral: [235, 14] },
    tokens: {
      "--background": "0 0% 100%",
      "--foreground": "0 0% 9%",
      "--card": "0 0% 100%",
      "--card-foreground": "0 0% 9%",
      "--popover": "0 0% 100%",
      "--popover-foreground": "0 0% 9%",
      // The indigo doubles as `--primary`: on Sila the dark button *is* the brand.
      "--primary": "240 66% 25%",
      "--primary-foreground": "0 0% 100%",
      "--secondary": "240 20% 97%",
      "--secondary-foreground": "240 30% 18%",
      "--muted": "240 20% 97%",
      "--muted-foreground": "240 6% 45%",
      "--accent": "240 24% 95%",
      "--accent-foreground": "240 30% 18%",
      "--border": "220 13% 91%",
      "--input": "220 13% 88%",
      "--brand": "240 66% 25%",
      "--brand-foreground": "0 0% 100%",
      "--ring": "240 66% 25%",
      // Their hero gradient runs indigo → blue → cyan → teal → lime; as a data ramp it gives the
      // charts the same signature without the accent having to shout anywhere else.
      "--chart-1": "240 66% 25%",
      "--chart-2": "225 72% 52%",
      "--chart-3": "196 76% 50%",
      "--chart-4": "165 58% 46%",
      "--chart-5": "82 62% 58%",
      "--success": "152 60% 36%",
      "--warning": "38 92% 48%",
      "--destructive": "0 72% 51%",
      "--success-foreground": "0 0% 100%",
      "--warning-foreground": "38 90% 12%",
      "--destructive-foreground": "0 0% 100%",
      "--shadow-color": "240 30% 20%",
    },
  },
  {
    id: "ember",
    label: "Ember",
    note: "Kineto's own — warm charcoal and a serif",
    swatch: "#f97316",
    mode: "dark",
    radius: "0.85rem",
    fonts: { display: "fraunces", body: "inter", mono: "jetbrains" },
    flip: { accent: [22, 92, 52], neutral: [32, 17] },
    tokens: {
      "--background": "24 14% 7%",
      "--foreground": "40 18% 92%",
      "--card": "24 13% 10%",
      "--card-foreground": "40 18% 92%",
      "--popover": "24 13% 10%",
      "--popover-foreground": "40 18% 92%",
      "--primary": "40 30% 96%",
      "--primary-foreground": "24 14% 10%",
      "--secondary": "26 10% 17%",
      "--secondary-foreground": "40 18% 92%",
      "--muted": "26 9% 15%",
      "--muted-foreground": "36 10% 62%",
      "--accent": "26 11% 19%",
      "--accent-foreground": "40 18% 92%",
      "--border": "28 10% 20%",
      "--input": "28 10% 22%",
      "--brand": "22 95% 57%",
      "--brand-foreground": "24 35% 8%",
      "--ring": "22 95% 57%",
      "--chart-1": "22 95% 57%",
      "--chart-2": "36 14% 70%",
      "--chart-3": "28 90% 68%",
      "--chart-4": "30 8% 48%",
      "--chart-5": "28 10% 32%",
      "--success": "142 56% 50%",
      "--warning": "38 95% 58%",
      "--destructive": "0 74% 60%",
      "--success-foreground": "142 80% 8%",
      "--warning-foreground": "36 90% 8%",
      "--destructive-foreground": "0 0% 100%",
      "--shadow-color": "0 0% 0%",
    },
  },
  {
    id: "blueprint",
    label: "Blueprint",
    note: "Cool paper, visible rules, 2px corners",
    swatch: "#1d6ae5",
    mode: "light",
    radius: "0.15rem",
    fonts: { display: "space-grotesk", body: "inter", mono: "space-mono" },
    flip: { accent: [217, 91, 60], neutral: [215, 18] },
    tokens: {
      "--background": "210 24% 98%",
      "--foreground": "215 28% 12%",
      "--card": "0 0% 100%",
      "--card-foreground": "215 28% 12%",
      "--popover": "0 0% 100%",
      "--popover-foreground": "215 28% 12%",
      "--primary": "215 30% 16%",
      "--primary-foreground": "210 20% 98%",
      "--secondary": "212 22% 94%",
      "--secondary-foreground": "215 28% 18%",
      "--muted": "212 22% 94%",
      "--muted-foreground": "215 12% 42%",
      "--accent": "212 30% 91%",
      "--accent-foreground": "215 28% 18%",
      // Darker than a typical hairline on purpose — a drawing sheet wants its rules to read.
      "--border": "214 20% 84%",
      "--input": "214 20% 78%",
      "--brand": "217 91% 45%",
      "--brand-foreground": "0 0% 100%",
      "--ring": "217 91% 45%",
      "--chart-1": "217 91% 45%",
      "--chart-2": "215 25% 32%",
      "--chart-3": "199 89% 48%",
      "--chart-4": "215 16% 62%",
      "--chart-5": "214 25% 82%",
      "--success": "158 64% 32%",
      "--warning": "32 95% 44%",
      "--destructive": "0 72% 48%",
      "--success-foreground": "0 0% 100%",
      "--warning-foreground": "32 90% 10%",
      "--destructive-foreground": "0 0% 100%",
      "--shadow-color": "215 40% 22%",
    },
  },
  {
    id: "noir",
    label: "Noir",
    note: "True black, one acid accent, no softness",
    swatch: "#c5f52a",
    mode: "dark",
    radius: "0.25rem",
    fonts: { display: "outfit", body: "inter", mono: "space-mono" },
    flip: { accent: [74, 88, 40], neutral: [0, 0] },
    tokens: {
      "--background": "0 0% 3%",
      "--foreground": "0 0% 96%",
      "--card": "0 0% 7%",
      "--card-foreground": "0 0% 96%",
      "--popover": "0 0% 7%",
      "--popover-foreground": "0 0% 96%",
      "--primary": "0 0% 96%",
      "--primary-foreground": "0 0% 5%",
      "--secondary": "0 0% 13%",
      "--secondary-foreground": "0 0% 96%",
      "--muted": "0 0% 11%",
      "--muted-foreground": "0 0% 60%",
      "--accent": "0 0% 15%",
      "--accent-foreground": "0 0% 96%",
      "--border": "0 0% 18%",
      "--input": "0 0% 20%",
      "--brand": "74 94% 56%",
      "--brand-foreground": "74 90% 8%",
      "--ring": "74 94% 56%",
      // Strictly neutral greys apart from chart-1/3 — the accent has to stay rare to stay loud.
      "--chart-1": "74 94% 56%",
      "--chart-2": "0 0% 72%",
      "--chart-3": "74 60% 72%",
      "--chart-4": "0 0% 46%",
      "--chart-5": "0 0% 28%",
      "--success": "142 60% 48%",
      "--warning": "45 95% 55%",
      "--destructive": "4 85% 60%",
      "--success-foreground": "142 80% 6%",
      "--warning-foreground": "45 90% 8%",
      "--destructive-foreground": "0 0% 100%",
      "--shadow-color": "0 0% 0%",
    },
  },
  {
    id: "bloom",
    label: "Bloom",
    note: "Lavender paper, wide corners, high serif",
    swatch: "#b45ce0",
    mode: "light",
    radius: "1.75rem",
    fonts: { display: "instrument", body: "manrope", mono: "jetbrains" },
    flip: { accent: [288, 70, 66], neutral: [280, 22] },
    tokens: {
      "--background": "280 40% 98.5%",
      "--foreground": "275 30% 16%",
      "--card": "0 0% 100%",
      "--card-foreground": "275 30% 16%",
      "--popover": "0 0% 100%",
      "--popover-foreground": "275 30% 16%",
      "--primary": "275 45% 22%",
      "--primary-foreground": "280 40% 99%",
      "--secondary": "280 35% 95%",
      "--secondary-foreground": "275 35% 22%",
      "--muted": "280 32% 95%",
      "--muted-foreground": "276 14% 48%",
      "--accent": "282 45% 93%",
      "--accent-foreground": "275 35% 22%",
      "--border": "280 28% 90%",
      "--input": "280 28% 87%",
      "--brand": "288 70% 55%",
      "--brand-foreground": "0 0% 100%",
      "--ring": "288 70% 55%",
      "--chart-1": "288 70% 55%",
      "--chart-2": "258 62% 62%",
      "--chart-3": "320 68% 64%",
      "--chart-4": "276 30% 72%",
      "--chart-5": "285 40% 87%",
      "--success": "152 52% 42%",
      "--warning": "35 92% 52%",
      "--destructive": "352 70% 55%",
      "--success-foreground": "0 0% 100%",
      "--warning-foreground": "35 90% 10%",
      "--destructive-foreground": "0 0% 100%",
      "--shadow-color": "285 40% 30%",
    },
  },
];

const hsl = (h: number, s: number, l: number) => formatHsl(h, Math.max(0, s), l);

/** Derive the mode a preset wasn't designed in, from its accent and neutral temperature. */
function flip(spec: PresetSpec): Record<string, string> {
  const [ah, as, al] = spec.flip.accent;
  const [nh, ns] = spec.flip.neutral;
  const accent = hsl(ah, as, al);
  // A light accent needs dark text on it and vice versa; getting this wrong is how you end up
  // with a navy button carrying navy text.
  const onAccent = al > 55 ? hsl(ah, Math.min(as, 90), 8) : "0 0% 100%";

  if (spec.mode === "light") {
    // …so we're building the dark counterpart.
    return {
      "--background": hsl(nh - 8, ns * 0.85, 6.5),
      "--foreground": hsl(nh + 8, ns, 92),
      "--card": hsl(nh - 8, ns * 0.8, 10),
      "--card-foreground": hsl(nh + 8, ns, 92),
      "--popover": hsl(nh - 8, ns * 0.8, 10),
      "--popover-foreground": hsl(nh + 8, ns, 92),
      "--primary": hsl(nh + 8, ns, 96),
      "--primary-foreground": hsl(nh - 8, ns, 10),
      "--secondary": hsl(nh - 6, ns * 0.6, 17),
      "--secondary-foreground": hsl(nh + 8, ns, 92),
      "--muted": hsl(nh - 6, ns * 0.55, 15),
      "--muted-foreground": hsl(nh + 4, ns * 0.6, 62),
      "--accent": hsl(nh - 6, ns * 0.65, 19),
      "--accent-foreground": hsl(nh + 8, ns, 92),
      "--border": hsl(nh - 4, ns * 0.6, 20),
      "--input": hsl(nh - 4, ns * 0.6, 22),
      "--brand": accent,
      "--brand-foreground": onAccent,
      "--ring": accent,
      "--chart-1": accent,
      "--chart-2": hsl(nh + 8, ns * 0.8, 70),
      "--chart-3": hsl(ah + 8, as - 4, Math.min(al + 12, 82)),
      "--chart-4": hsl(nh - 2, ns * 0.5, 48),
      "--chart-5": hsl(nh - 4, ns * 0.6, 32),
      "--success": "142 56% 50%",
      "--success-foreground": "142 80% 8%",
      "--warning": "38 95% 58%",
      "--warning-foreground": "36 90% 8%",
      "--destructive": "0 74% 60%",
      "--destructive-foreground": "0 0% 100%",
      "--shadow-color": "0 0% 0%",
    };
  }

  return {
    "--background": hsl(nh, ns * 0.9, 97),
    "--foreground": hsl(nh - 8, ns * 0.7, 12),
    "--card": hsl(nh, ns * 0.6, 99.5),
    "--card-foreground": hsl(nh - 8, ns * 0.7, 12),
    "--popover": hsl(nh, ns * 0.6, 99.5),
    "--popover-foreground": hsl(nh - 8, ns * 0.7, 12),
    "--primary": hsl(nh - 8, ns * 0.8, 13),
    "--primary-foreground": hsl(nh, ns * 0.5, 98),
    "--secondary": hsl(nh, ns, 93),
    "--secondary-foreground": hsl(nh - 8, ns * 0.8, 18),
    "--muted": hsl(nh, ns, 93),
    "--muted-foreground": hsl(nh - 4, ns * 0.45, 42),
    "--accent": hsl(nh, ns * 1.2, 91),
    "--accent-foreground": hsl(nh - 8, ns * 0.8, 18),
    "--border": hsl(nh, ns * 0.9, 87),
    "--input": hsl(nh, ns * 0.9, 85),
    "--brand": accent,
    "--brand-foreground": onAccent,
    "--ring": accent,
    "--chart-1": accent,
    "--chart-2": hsl(nh - 8, ns * 0.6, 30),
    "--chart-3": hsl(ah + 6, as - 6, Math.min(al + 12, 78)),
    "--chart-4": hsl(nh - 2, ns * 0.45, 62),
    "--chart-5": hsl(nh, ns * 1.2, 82),
    "--success": "142 58% 37%",
    "--success-foreground": "0 0% 100%",
    "--warning": "36 95% 46%",
    "--warning-foreground": "24 30% 12%",
    "--destructive": "0 72% 50%",
    "--destructive-foreground": "0 0% 100%",
    "--shadow-color": hsl(nh - 8, ns * 1.6, 18),
  };
}

export const PRESETS: Preset[] = SPECS.map((spec) => {
  const { tokens, flip: _flip, ...rest } = spec;
  const other = flip(spec);
  return {
    ...rest,
    light: spec.mode === "light" ? tokens : other,
    dark: spec.mode === "dark" ? tokens : other,
  };
});

/* ---- color conversion ---------------------------------------------------------------------- */

/** Parse a `H S% L%` triple. Returns null for anything that isn't one (e.g. an unresolved var). */
export function parseHsl(raw: string): [number, number, number] | null {
  const m = raw.trim().match(/^(-?[\d.]+)\s+(-?[\d.]+)%\s+(-?[\d.]+)%$/);
  if (!m || !m[1] || !m[2] || !m[3]) return null;
  return [parseFloat(m[1]), parseFloat(m[2]), parseFloat(m[3])];
}

export function formatHsl(h: number, s: number, l: number): string {
  const r = (n: number) => Math.round(n * 10) / 10;
  return `${r(h)} ${r(s)}% ${r(l)}%`;
}

export function hslToHex(h: number, s: number, l: number): string {
  const sat = s / 100;
  const lig = l / 100;
  const k = (n: number) => (n + h / 30) % 12;
  const a = sat * Math.min(lig, 1 - lig);
  const f = (n: number) =>
    lig - a * Math.max(-1, Math.min(Math.min(k(n) - 3, 9 - k(n)), 1));
  const toHex = (v: number) =>
    Math.round(255 * v)
      .toString(16)
      .padStart(2, "0");
  return `#${toHex(f(0))}${toHex(f(8))}${toHex(f(4))}`;
}

export function hexToHsl(hex: string): [number, number, number] {
  const clean = hex.replace("#", "");
  const full =
    clean.length === 3
      ? clean
          .split("")
          .map((c) => c + c)
          .join("")
      : clean;

  const r = parseInt(full.slice(0, 2), 16) / 255;
  const g = parseInt(full.slice(2, 4), 16) / 255;
  const b = parseInt(full.slice(4, 6), 16) / 255;

  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const l = (max + min) / 2;
  const d = max - min;

  if (d === 0) return [0, 0, l * 100];

  const s = d / (1 - Math.abs(2 * l - 1));
  let h: number;
  if (max === r) h = ((g - b) / d) % 6;
  else if (max === g) h = (b - r) / d + 2;
  else h = (r - g) / d + 4;

  h = h * 60;
  if (h < 0) h += 360;

  return [h, s * 100, l * 100];
}
