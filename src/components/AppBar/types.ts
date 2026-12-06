import { ReactNode } from "react";
import { AccessibilityRole, StyleProp, ViewStyle } from "react-native";
import { TypographyVariant } from "../../core/typography/types";

/** Props for the AppBar component. */
export interface AppBarProps {
  /** Leading element rendered at the start of the app bar (e.g. navigation icon button). */
  leading?: ReactNode;
  /** Trailing element or fragment of actions rendered at the end of the app bar. */
  trailing?: ReactNode;
  /** Primary title text or custom element displayed in the app bar. */
  headline?: string | ReactNode;
  /** Optional secondary text or custom element displayed beneath the headline. */
  subtitle?: string | ReactNode;
  /** Custom style applied to the outer animated container. */
  style?: StyleProp<ViewStyle>;
  /** Whether underlying content is scrolled, transitioning the background to surfaceContainer. Defaults to `false`. */
  isScrolled?: boolean;
}

/** Props for the internal TextSlot sub-component. */
export interface TextSlotProps {
  /** String or custom node rendered inside the slot. */
  content?: string | ReactNode;
  /** Typography variant applied when content is a string. */
  variant: TypographyVariant;
  /** Text color applied when content is a string. */
  color: string;
  /** Optional accessibility role applied when content is a string. */
  accessibilityRole?: AccessibilityRole;
}
