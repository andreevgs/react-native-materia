/**
 * Constants for MD3 Bottom Sheet specs, gestures, and platform styles.
 * @see https://m3.material.io/components/bottom-sheets/specs
 */
import { Platform, ViewStyle } from "react-native";

// --- Layout Specs ---

/** Maximum container width for a bottom sheet according to MD3 specs (640dp). */
export const BOTTOM_SHEET_MAX_WIDTH = 640;

/** Horizontal and top margin applied on large screens wider than 640dp (56dp). */
export const BOTTOM_SHEET_LARGE_SCREEN_MARGIN = 56;

/** Minimum top margin from the viewport edge on compact screens (72dp). */
export const BOTTOM_SHEET_TOP_MARGIN = 72;

/** Height of the bottom overscroll skirt preventing gaps during upward spring bounce (1000dp). */
export const BOTTOM_SHEET_OVERSCROLL_SKIRT_HEIGHT = 1000;

// --- Drag Handle Specs ---

/** Visual width of the drag handle pill (32dp). */
export const DRAG_HANDLE_WIDTH = 32;

/** Visual height of the drag handle pill (4dp). */
export const DRAG_HANDLE_HEIGHT = 4;

/** Vertical padding above and below the drag handle pill for a 48dp hit target (22dp). */
export const DRAG_HANDLE_PADDING_VERTICAL = 22;

// --- Gesture & Animation Specs ---

/** Downward flick velocity threshold in dp/s that triggers sheet dismissal. */
export const BOTTOM_SHEET_DISMISS_VELOCITY = 1000;

/** Fraction of sheet height dragged downward that triggers sheet dismissal. */
export const BOTTOM_SHEET_DISMISS_THRESHOLD = 0.4;

/** Rubber-band resistance multiplier applied during overscroll gestures. */
export const BOTTOM_SHEET_OVERSCROLL_RESISTANCE = 0.15;

/** Spring configuration for bottom sheet open and settle animations. */
export const BOTTOM_SHEET_SPRING_CONFIG = {
  damping: 30,
  stiffness: 250,
  mass: 1,
  overshootClamping: false,
  restDisplacementThreshold: 0.1,
  restSpeedThreshold: 5,
};

// --- Portal & Accessibility Defaults ---

/** Default portal host name used by ModalBottomSheet. */
export const BOTTOM_SHEET_DEFAULT_PORTAL_NAME = "root";

/** Default accessibility label for the modal scrim button. */
export const BOTTOM_SHEET_SCRIM_DEFAULT_ACCESSIBILITY_LABEL =
  "Close bottom sheet";

/** Default accessibility label for the interactive drag handle button. */
export const BOTTOM_SHEET_DRAG_HANDLE_DEFAULT_ACCESSIBILITY_LABEL =
  "Close bottom sheet";

// --- Platform Styles ---

/** Static web-specific style for the modal scrim pressable area. */
export const webScrimStyle: ViewStyle = Platform.select({
  web: {
    cursor: "auto",
    outlineStyle: "none",
  },
  default: {},
}) as ViewStyle;

/** Static web-specific style for the interactive drag handle pressable area. */
export const webDragHandleInteractiveStyle: ViewStyle = Platform.select({
  web: {
    cursor: "pointer",
    userSelect: "none",
    outlineStyle: "none",
  },
  default: {},
}) as ViewStyle;
