/**
 * Foundational Material Design 3 design tokens for React Native Materia.
 * Includes spacing, shape, elevation, state opacities, component sizing, and motion scales.
 */

// --- Spacing ---

/**
 * Spacing tokens based on the 8dp baseline grid (with 4dp increments for finer nuances).
 * @see https://m3.material.io/foundations/layout/grids-spacing/spacing
 */
export const spacing = {
  /** No spacing (0dp). */
  none: 0,
  /** Extra extra small spacing for fine-tuning (2dp). */
  xxs: 2,
  /** Extra small spacing for compact elements (4dp). */
  xs: 4,
  /** Intermediate spacing between xs and s (6dp). */
  xss: 6,
  /** Small spacing base grid unit (8dp). */
  s: 8,
  /** Intermediate spacing between s and m (10dp). */
  sm: 10,
  /** Medium spacing for internal padding (12dp). */
  m: 12,
  /** Large spacing for standard screen margins and content padding (16dp). */
  l: 16,
  /** Extra large spacing for visual separation (24dp). */
  xl: 24,
  /** Extra extra large spacing between major sections (32dp). */
  xxl: 32,
  /** Large layout gap spacing (48dp). */
  xxxl: 48,
  /** Significant hero whitespace spacing (64dp). */
  xxxxl: 64,
} as const;

// --- Shape ---

/**
 * Shape scale tokens for component corner rounding in dp.
 * @see https://m3.material.io/styles/shape/corner-radius-scale
 */
export const shape = {
  /** Sharp rectangular corners (0dp). */
  none: 0,
  /** Extra small corner radius for autocomplete menus, snackbars, and text field indicators (4dp). */
  extraSmall: 4,
  /** Small corner radius for chips, rich tooltips, and compact cards (8dp). */
  small: 8,
  /** Medium corner radius for default cards and small FABs (12dp). */
  medium: 12,
  /** Large corner radius for navigation drawers, large FABs, and extended FABs (16dp). */
  large: 16,
  /** Extra large corner radius for dialogs, time pickers, and sheets (28dp). */
  extraLarge: 28,
  /** Full stadium rounding for pill buttons, badges, sliders, and switches (9999dp). */
  full: 9999,
} as const;

// --- Elevation ---

/**
 * Elevation levels mapping MD3 depth (0-5) to Android elevation and iOS shadow metrics.
 * `shadowColor` is intentionally omitted and should be supplied via `colors.shadow`.
 * @see https://m3.material.io/styles/elevation/tokens
 */
export const elevation = {
  /** Level 0: no elevation for flat layouts. */
  level0: {
    elevation: 0,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0,
    shadowRadius: 0,
  },
  /** Level 1: elevated cards and switch thumbs (1dp). */
  level1: {
    elevation: 1,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.18,
    shadowRadius: 1.0,
  },
  /** Level 2: contained buttons and hovered/focused cards (3dp). */
  level2: {
    elevation: 3,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 1.41,
  },
  /** Level 3: dropdown menus, scrolled top app bars, and dialogs (6dp). */
  level3: {
    elevation: 6,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.22,
    shadowRadius: 2.22,
  },
  /** Level 4: high-priority dialogs and hovered FABs (8dp). */
  level4: {
    elevation: 8,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.24,
    shadowRadius: 2.62,
  },
  /** Level 5: modal sheets and toast notifications (12dp). */
  level5: {
    elevation: 12,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.26,
    shadowRadius: 3.0,
  },
} as const;

// --- State Layers ---

/**
 * State layer opacity values applied over interactive surfaces to indicate interaction states.
 * @see https://m3.material.io/foundations/interaction/states/applying-states
 */
export const stateOpacity = {
  /** Opacity for hover state (web/desktop). */
  hover: 0.08,
  /** Opacity for focus state. */
  focus: 0.1,
  /** Opacity for pressed state and ripple overlays. */
  pressed: 0.1,
  /** Opacity for dragged state. */
  dragged: 0.16,
  /** Container background opacity for disabled elements relative to `onSurface`. */
  disabledContainer: 0.12,
  /** Foreground text and icon opacity for disabled elements relative to `onSurface`. */
  disabledContent: 0.38,
  /** Lighter container opacity for disabled filled inputs (e.g., filled TextField). */
  disabledFilledContainer: 0.04,
} as const;

// --- Component Sizing ---

/** Standard MD3 button container height scale in dp. */
export const buttonScale = {
  /** Extra small button height (32dp). */
  xs: { height: 32 },
  /** Small button height (40dp). */
  s: { height: 40 },
  /** Medium button height (56dp). */
  m: { height: 56 },
  /** Large button height (96dp). */
  l: { height: 96 },
  /** Extra large button height (136dp). */
  xl: { height: 136 },
} as const;

/** Standard MD3 icon button container size scale in dp. */
export const iconButtonScale = {
  /** Extra small icon button dimensions (32dp x 32dp). */
  xs: { width: 32, height: 32 },
  /** Small icon button dimensions (40dp x 40dp). */
  s: { width: 40, height: 40 },
  /** Medium icon button dimensions (56dp x 56dp). */
  m: { width: 56, height: 56 },
  /** Large icon button dimensions (96dp x 96dp). */
  l: { width: 96, height: 96 },
  /** Extra large icon button dimensions (136dp x 136dp). */
  xl: { width: 136, height: 136 },
} as const;

/** Standard MD3 chip container height scale in dp. */
export const chipScale = {
  /** Default chip height (32dp). */
  default: { height: 32 },
} as const;

/** Standardized icon dimensions in dp. */
export const iconSize = {
  /** Compact icon size for chips and dense elements (18dp). */
  "18dp": 18,
  /** Standard icon size for buttons and inline actions (20dp). */
  "20dp": 20,
  /** Default icon size for standalone icons, text fields, and navigation items (24dp). */
  "24dp": 24,
  /** Medium graphic and avatar placeholder icon size (40dp). */
  "40dp": 40,
  /** Hero and empty-state icon size (48dp). */
  "48dp": 48,
} as const;

// --- Motion ---

/**
 * Motion duration tokens based on Material Design 3 (in ms).
 * @see https://m3.material.io/styles/motion/easing-and-duration/tokens-specs
 */
export const duration = {
  /** Micro-animations such as checkbox checks (50ms). */
  short1: 50,
  /** Small, simple transitions (100ms). */
  short2: 100,
  /** Small component state transitions (150ms). */
  short3: 150,
  /** Standard duration for simple component state transitions (200ms). */
  short4: 200,
  /** Entering transitions of small components (250ms). */
  medium1: 250,
  /** Standard component state transitions (300ms). */
  medium2: 300,
  /** Entering transitions of medium components (350ms). */
  medium3: 350,
  /** Exiting and collapsing transitions (400ms). */
  medium4: 400,
  /** Entering transitions of large components (450ms). */
  long1: 450,
  /** Complex animations (500ms). */
  long2: 500,
  /** Heavy screen transitions (550ms). */
  long3: 550,
  /** Maximum standard duration for transitions (600ms). */
  long4: 600,
} as const;

/**
 * Cubic-bezier easing curve tokens based on Material Design 3.
 * @see https://m3.material.io/styles/motion/easing-and-duration/tokens-specs
 */
export const easing = {
  /** Emphasized easing for primary transitions: cubic-bezier(0.2, 0.0, 0.0, 1.0). */
  emphasized: [0.2, 0.0, 0.0, 1.0] as const,
  /** Emphasized decelerate easing for incoming elements: cubic-bezier(0.05, 0.7, 0.1, 1.0). */
  emphasizedDecelerate: [0.05, 0.7, 0.1, 1.0] as const,
  /** Emphasized accelerate easing for outgoing elements: cubic-bezier(0.3, 0.0, 0.8, 0.15). */
  emphasizedAccelerate: [0.3, 0.0, 0.8, 0.15] as const,
  /** Standard easing for utilitarian on-screen transitions: cubic-bezier(0.2, 0.0, 0.0, 1.0). */
  standard: [0.2, 0.0, 0.0, 1.0] as const,
  /** Standard decelerate easing for utilitarian incoming elements: cubic-bezier(0.0, 0.0, 0.0, 1.0). */
  standardDecelerate: [0.0, 0.0, 0.0, 1.0] as const,
  /** Standard accelerate easing for utilitarian outgoing elements: cubic-bezier(0.3, 0.0, 1.0, 1.0). */
  standardAccelerate: [0.3, 0.0, 1.0, 1.0] as const,
  /** Linear constant-velocity easing: cubic-bezier(0.0, 0.0, 1.0, 1.0). */
  linear: [0.0, 0.0, 1.0, 1.0] as const,
} as const;
