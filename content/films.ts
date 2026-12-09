// Window film range from the Cooltex 2026 product list (28 Feb 2026). Numbers only, shared by every
// language, the comparison table, Product JSON-LD and llms.txt. The source is a wholesale price list:
// prices are never published on the site.
type Span = number | [number, number];

export type Film = {
  model: string;
  uv: number;
  /** Infrared rejection, %: a single figure or the series' range. */
  ir: Span;
  /** Expected film life in years (not a warranty). */
  years: Span;
  /** Key into the dictionary's `compare.features`. */
  feature?: "clear" | "tin" | "green" | "silver" | "gold" | "color";
  /** Sub-models as named in the list, language-neutral. */
  variants?: string;
};

export const films: Film[] = [
  { model: "RX", uv: 99, ir: [46, 75], years: 3 },
  { model: "RT", uv: 99, ir: [10, 20], years: 3, variants: "RT05 (IR 65%), RT50 (IR 20%)" },
  { model: "NanoX", uv: 99, ir: [50, 75], years: 3 },
  { model: "M Series", uv: 99, ir: 90, years: 3 },
  { model: "MC Series", uv: 99, ir: 95, years: 3 },
  { model: "CTX", uv: 99, ir: [80, 90], years: 5 },
  { model: "CTX 70 / 70BL", uv: 99, ir: 91, years: 5, feature: "clear" },
  { model: "PM Series", uv: 100, ir: 97, years: 5 },
  { model: "NC Series", uv: 99, ir: 97, years: 7, feature: "tin" },
  { model: "XG 10", uv: 99, ir: 90, years: [3, 5], feature: "green" },
  { model: "XR 10", uv: 99, ir: 80, years: [3, 5], feature: "silver" },
  { model: "CT GOLD", uv: 99, ir: 90, years: [3, 5], feature: "gold" },
  { model: "IS Series", uv: 99, ir: [65, 97], years: [1, 3], feature: "color" },
];

/** "46–75" for a range, "91" for a single figure. */
export const span = (v: Span) => (Array.isArray(v) ? `${v[0]}–${v[1]}` : String(v));

/** Generic shade guide, visible light transmission %: the hero panes, shade cards and OG image. */
export const shades = [80, 70, 50, 35, 10];

export const tx301 = {
  model: "TX301",
  thicknessMm: 2,
  sheetMm: [460, 800] as const,
  sheetsPerBox: 10,
  areaM2: 3.68,
  weightKgM2: 3.48,
  peelNcm: 10,
  shelfLifeYears: 4,
  maxStorageC: 50,
};
