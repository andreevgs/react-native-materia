import { TextStyle } from "react-native";

/**
 * Material Design 3 type scale role names.
 * @see https://m3.material.io/styles/typography/type-scale-tokens
 */
export type TypographyVariant =
  | "displayLarge"
  | "displayMedium"
  | "displaySmall"
  | "headlineLarge"
  | "headlineMedium"
  | "headlineSmall"
  | "titleLarge"
  | "titleMedium"
  | "titleSmall"
  | "labelLarge"
  | "labelMedium"
  | "labelSmall"
  | "bodyLarge"
  | "bodyMedium"
  | "bodySmall";

/** Base MD3 type scale metrics (size, line height, letter spacing, weight) without font family. */
export type TypographyScale = Record<
  TypographyVariant,
  Omit<TextStyle, "fontFamily">
>;

/** Resolved map of React Native TextStyle objects for all 15 MD3 typography variants. */
export type MateriaTypography = Record<TypographyVariant, TextStyle>;

/** Static font family mapping for platforms or fonts that separate regular and medium weights into distinct font files. */
export interface TypefaceStaticFonts {
  /** Font family name used for regular (`400`) weight variants. */
  fontFamilyRegular: string;
  /** Font family name used for medium (`500`) weight variants. */
  fontFamilyMedium: string;
}

/** Font family and optional weight override for a brand or plain typeface role. */
export interface Typeface {
  /** Single variable/system font family name or static regular/medium font mapping. */
  fontFamily: string | TypefaceStaticFonts;
  /** Optional font weight override (e.g. `"normal"` with static fonts to prevent faux-bolding). Defaults to the MD3 scale weight. */
  fontWeight?: TextStyle["fontWeight"];
}

/** Configuration options passed to `generateMateriaTypography`. */
export interface TypographyConfig {
  /** Expressive typeface applied to `display*` and `headline*` variants. */
  brand: Typeface;
  /** Neutral typeface applied to `title*`, `label*`, and `body*` variants. */
  plain: Typeface;
  /** Whether to disable Android extra font padding (`includeFontPadding: false`) for consistent vertical rhythm. */
  fixVerticalRhythm: boolean;
}
