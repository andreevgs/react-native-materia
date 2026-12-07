/**
 * Layout and interaction constants for Switch based on MD3 specification.
 * @see https://m3.material.io/components/switch/specs
 */

import { Platform, ViewStyle } from "react-native";

// --- Track Specs ---

/** Width of the switch track (52dp). */
export const TRACK_WIDTH = 52;

/** Visual height of the switch track (32dp). */
export const TRACK_HEIGHT = 32;

/** Border stroke width of the switch track (2dp). */
export const TRACK_BORDER_WIDTH = 2;

/** Minimum accessible touch target height (48dp). */
export const TRACK_TOUCH_TARGET_SIZE = 48;

/** Vertical hitSlop applied to expand the 32dp track to a 48dp touch target (8dp). */
export const TRACK_VERTICAL_HIT_SLOP =
  (TRACK_TOUCH_TARGET_SIZE - TRACK_HEIGHT) / 2;

/** HitSlop rectangle expanding the 32dp track to a 48dp touch target. */
export const TRACK_VERTICAL_HIT_SLOP_INSETS = {
  top: TRACK_VERTICAL_HIT_SLOP,
  bottom: TRACK_VERTICAL_HIT_SLOP,
} as const;

// --- Thumb Specs ---

/** Diameter of the thumb in the unselected state (16dp). */
export const THUMB_SIZE_UNSELECTED = 16;

/** Diameter of the thumb in the selected state (24dp). */
export const THUMB_SIZE_SELECTED = 24;

/** Diameter of the thumb when pressed (28dp). */
export const THUMB_SIZE_PRESSED = 28;

/** Inner left offset of the unselected thumb inside the track border (6dp). */
export const THUMB_OFFSET_UNSELECTED = 6;

/** Horizontal travel distance of the thumb from unselected to selected (16dp). */
export const THUMB_TRAVEL = 16;

/** Maximum horizontal stretch added to the thumb mid-transition (12dp). */
export const THUMB_STRETCH_MAX = 12;

// --- Static Platform Styles ---

/** Web styles to disable text selection, focus ring outline, and set pointer cursor. */
export const webTouchStyle: ViewStyle = Platform.select({
  web: {
    userSelect: "none",
    outlineStyle: "none",
    cursor: "pointer",
  },
  default: {},
}) as ViewStyle;

/** Web styles to restore default cursor when interaction is disabled. */
export const webDisabledStyle: ViewStyle = Platform.select({
  web: {
    cursor: "default",
  },
  default: {},
}) as ViewStyle;
