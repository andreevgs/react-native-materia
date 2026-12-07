/**
 * Layout and animation constants for TextField based on MD3 specification.
 * @see https://m3.material.io/components/text-fields/specs
 */

import { Platform, TextStyle } from "react-native";

// --- Container Specs ---

/** Default height of the TextField container (56dp). */
export const CONTAINER_HEIGHT = 56;

// --- Label Specs ---

/** Scale factor applied to the label when floating. */
export const LABEL_SCALE = 0.75;

/** Horizontal origin compensation factor for the scaled floating label. */
export const LABEL_SCALE_COMPENSATION_X = (1 - LABEL_SCALE) / 2;

/** Vertical offset of the label in the unpopulated resting state (16dp). */
export const LABEL_TRANSLATE_Y_UNPOPULATED = 16;

/** Vertical offset of the floating label in filled mode (4dp). */
export const LABEL_TRANSLATE_Y_POPULATED_FILLED = 4;

/** Vertical offset of the floating label in outlined mode (-12dp). */
export const LABEL_TRANSLATE_Y_POPULATED_OUTLINED = -12;

/** Horizontal shift to align the floating label past the 24dp leading icon and 12dp margin in outlined mode (-36dp). */
export const OUTLINED_LEADING_ICON_SHIFT = -36;

// --- Indicator & Outline Specs ---

/** Stroke thickness of the indicator and outline when unfocused (1dp). */
export const INDICATOR_HEIGHT_INACTIVE = 1;

/** Stroke thickness of the indicator and outline when focused (2dp). */
export const INDICATOR_HEIGHT_ACTIVE = 2;

/** Total horizontal padding around the label inside the outline notch, 4dp on each side (8dp). */
export const NOTCH_PADDING = 8;

/** Fixed width of the left outline segment before the label notch begins (12dp). */
export const OUTLINED_NOTCH_LEAD_WIDTH = 12;

// --- Supporting Text Specs ---

/** Maximum expanded height of the supporting text container (24dp). */
export const SUPPORTING_TEXT_MAX_HEIGHT = 24;

// --- Static Platform Styles ---

/** Web styles to remove the default browser focus outline on the text input. */
export const webInputStyle: TextStyle = Platform.select({
  web: {
    outlineStyle: "none",
  },
  default: {},
}) as TextStyle;
