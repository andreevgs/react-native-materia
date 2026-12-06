import { PressableProps, StyleProp, ViewStyle } from "react-native";
import { IconSource } from "../../types";

/** Visual presentation modes for the IconButton component. */
export type IconButtonMode = "filled" | "tonal" | "outlined" | "standard";

/** Props for the IconButton component. */
export interface IconButtonProps extends Omit<
  PressableProps,
  "style" | "children"
> {
  /** Icon rendered inside the button. */
  icon: IconSource;
  /** Visual presentation mode. Defaults to `"standard"`. */
  mode?: IconButtonMode;
  /** Whether interaction is disabled. Defaults to `false`. */
  disabled?: boolean;
  /** Whether to show a loading indicator and disable interaction. Defaults to `false`. */
  loading?: boolean;
  /** Custom style for the outer button container. */
  style?: StyleProp<ViewStyle>;
}

/** Resolved color configuration for the current IconButton state. */
export interface IconButtonStyleConfig {
  /** Background color of the button container. */
  backgroundColor: string;
  /** Color of the icon, loading indicator, and ripple. */
  iconColor: string;
  /** Border stroke color of the button container. */
  borderColor: string;
}
