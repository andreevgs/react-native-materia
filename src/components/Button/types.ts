import { ReactNode } from "react";
import { ViewStyle, TextStyle, StyleProp, PressableProps } from "react-native";
import { IconSource } from "../../types";

/** Visual presentation modes for the Button component. */
export type ButtonMode = "filled" | "tonal" | "outlined" | "elevated" | "text";

/** Props for the Button component. */
export interface ButtonProps extends Omit<PressableProps, "style"> {
  /** Content rendered inside the button, typically a text label. */
  children: ReactNode;
  /** Visual presentation mode. Defaults to `"filled"`. */
  mode?: ButtonMode;
  /** Whether interaction is disabled. Defaults to `false`. */
  disabled?: boolean;
  /** Whether to show a loading indicator and disable interaction. Defaults to `false`. */
  loading?: boolean;
  /** Optional leading icon rendered before the label. */
  icon?: IconSource;
  /** Custom style for the outer button container. */
  style?: StyleProp<ViewStyle>;
  /** Custom text style for the button label. */
  labelStyle?: StyleProp<TextStyle>;
}

/** Resolved color configuration for the current Button state. */
export interface ButtonStyleConfig {
  /** Background color of the button container. */
  backgroundColor: string;
  /** Color of the button label, icon, and ripple. */
  textColor: string;
  /** Border stroke color of the button container. */
  borderColor: string;
}
