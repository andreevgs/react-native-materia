import * as tokens from "./tokens";

/**
 * Material Design 3 color role tokens for a single theme scheme.
 * @see https://m3.material.io/styles/color/roles
 */
export interface MateriaScheme {
  /** High-emphasis fill color for key components and actions. */
  primary: string;
  /** Surface tint color applied for tonal elevation overlays. */
  surfaceTint: string;
  /** Content color used on top of `primary`. */
  onPrimary: string;
  /** Standout container fill color for primary emphasis elements. */
  primaryContainer: string;
  /** Content color used on top of `primaryContainer`. */
  onPrimaryContainer: string;
  /** Less prominent accent color for supporting components. */
  secondary: string;
  /** Content color used on top of `secondary`. */
  onSecondary: string;
  /** Container fill color for secondary emphasis elements. */
  secondaryContainer: string;
  /** Content color used on top of `secondaryContainer`. */
  onSecondaryContainer: string;
  /** Contrasting accent color used to balance primary and secondary roles. */
  tertiary: string;
  /** Content color used on top of `tertiary`. */
  onTertiary: string;
  /** Container fill color for tertiary emphasis elements. */
  tertiaryContainer: string;
  /** Content color used on top of `tertiaryContainer`. */
  onTertiaryContainer: string;
  /** High-emphasis color indicating errors or destructive actions. */
  error: string;
  /** Content color used on top of `error`. */
  onError: string;
  /** Container fill color for error states and banners. */
  errorContainer: string;
  /** Content color used on top of `errorContainer`. */
  onErrorContainer: string;
  /** Default canvas background color behind scrollable content. */
  background: string;
  /** Content color used on top of `background`. */
  onBackground: string;
  /** Default neutral surface color for cards, sheets, and containers. */
  surface: string;
  /** Primary content color used on top of `surface`. */
  onSurface: string;
  /** Subtle neutral surface variant for lower-emphasis containers. */
  surfaceVariant: string;
  /** Secondary content color used on top of `surface` and `surfaceVariant`. */
  onSurfaceVariant: string;
  /** Prominent border color for inputs, buttons, and dividers. */
  outline: string;
  /** Subtle decorative border and divider color. */
  outlineVariant: string;
  /** Color used for elevation drop shadows. */
  shadow: string;
  /** Color used for modal backdrop overlays. */
  scrim: string;
  /** Contrasting surface color for snackbars and tooltips. */
  inverseSurface: string;
  /** Content color used on top of `inverseSurface`. */
  inverseOnSurface: string;
  /** Primary accent color used on top of `inverseSurface`. */
  inversePrimary: string;
  /** Theme-invariant primary fill color consistent across light and dark modes. */
  primaryFixed: string;
  /** High-contrast content color used on top of `primaryFixed`. */
  onPrimaryFixed: string;
  /** Stronger, dimmer variant of `primaryFixed`. */
  primaryFixedDim: string;
  /** Lower-emphasis content color used on top of `primaryFixed`. */
  onPrimaryFixedVariant: string;
  /** Theme-invariant secondary fill color consistent across light and dark modes. */
  secondaryFixed: string;
  /** High-contrast content color used on top of `secondaryFixed`. */
  onSecondaryFixed: string;
  /** Stronger, dimmer variant of `secondaryFixed`. */
  secondaryFixedDim: string;
  /** Lower-emphasis content color used on top of `secondaryFixed`. */
  onSecondaryFixedVariant: string;
  /** Theme-invariant tertiary fill color consistent across light and dark modes. */
  tertiaryFixed: string;
  /** High-contrast content color used on top of `tertiaryFixed`. */
  onTertiaryFixed: string;
  /** Stronger, dimmer variant of `tertiaryFixed`. */
  tertiaryFixedDim: string;
  /** Lower-emphasis content color used on top of `tertiaryFixed`. */
  onTertiaryFixedVariant: string;
  /** Dimmest neutral surface color in the surface hierarchy. */
  surfaceDim: string;
  /** Brightest neutral surface color in the surface hierarchy. */
  surfaceBright: string;
  /** Lowest-emphasis surface container level. */
  surfaceContainerLowest: string;
  /** Low-emphasis surface container level. */
  surfaceContainerLow: string;
  /** Default surface container level. */
  surfaceContainer: string;
  /** High-emphasis surface container level. */
  surfaceContainerHigh: string;
  /** Highest-emphasis surface container level. */
  surfaceContainerHighest: string;
}

/** Collection of light and dark Material Design 3 color schemes across contrast levels. */
export interface MateriaSchemes {
  /** Standard contrast light color scheme. */
  light: MateriaScheme;
  /** Medium contrast light color scheme. */
  "light-medium-contrast": MateriaScheme;
  /** High contrast light color scheme. */
  "light-high-contrast": MateriaScheme;
  /** Standard contrast dark color scheme. */
  dark: MateriaScheme;
  /** Medium contrast dark color scheme. */
  "dark-medium-contrast": MateriaScheme;
  /** High contrast dark color scheme. */
  "dark-high-contrast": MateriaScheme;
}

/** Material Design 3 tonal palette keyed by luminance tone from 0 (black) to 100 (white). */
export interface MateriaTonalPalette {
  /** Tone 0 (pure black). */
  "0": string;
  /** Tone 5. */
  "5": string;
  /** Tone 10. */
  "10": string;
  /** Tone 15. */
  "15": string;
  /** Tone 20. */
  "20": string;
  /** Tone 25. */
  "25": string;
  /** Tone 30. */
  "30": string;
  /** Tone 35. */
  "35": string;
  /** Tone 40. */
  "40": string;
  /** Tone 50. */
  "50": string;
  /** Tone 60. */
  "60": string;
  /** Tone 70. */
  "70": string;
  /** Tone 80. */
  "80": string;
  /** Tone 90. */
  "90": string;
  /** Tone 95. */
  "95": string;
  /** Tone 98. */
  "98": string;
  /** Tone 99. */
  "99": string;
  /** Tone 100 (pure white). */
  "100": string;
}

/** Set of core Material Design 3 tonal palettes generated from a seed color. */
export interface MateriaPalettes {
  /** Primary key color tonal palette. */
  primary: MateriaTonalPalette;
  /** Secondary key color tonal palette. */
  secondary: MateriaTonalPalette;
  /** Tertiary key color tonal palette. */
  tertiary: MateriaTonalPalette;
  /** Neutral tonal palette used for backgrounds and surfaces. */
  neutral: MateriaTonalPalette;
  /** Neutral variant tonal palette used for outlines and surface variants. */
  "neutral-variant": MateriaTonalPalette;
}

/** Source key colors used to derive a Material Design 3 theme. */
export interface MateriaCoreColors {
  /** Primary seed hex color. */
  primary: string;
  /** Optional additional named core hex colors. */
  [key: string]: string;
}

/** Complete Material Design 3 theme definition compatible with Material Theme Builder exports. */
export interface MateriaTheme {
  /** Human-readable description of the theme. */
  description: string;
  /** Source seed hex color used to generate the theme. */
  seed: string;
  /** Source core colors used for palette generation. */
  coreColors: MateriaCoreColors;
  /** Optional list of custom extended hex colors. */
  extendedColors: string[];
  /** Generated color schemes for light, dark, and contrast variants. */
  schemes: MateriaSchemes;
  /** Underlying tonal palettes for each key color role. */
  palettes: MateriaPalettes;
}

/** Theme color mode selection for MateriaProvider. */
export type MateriaThemeMode = "system" | "light" | "dark";

/** Contrast level selection for Material Design 3 color schemes. */
export type MateriaContrastLevel = "standard" | "medium" | "high";

/** Design token dictionary type derived from foundational MD3 tokens. */
export type Tokens = typeof tokens;
