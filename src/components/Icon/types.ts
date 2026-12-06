import { StyleProp, ViewStyle, AccessibilityProps } from "react-native";
import { IconSource } from "../../types";

/** Props for the Icon component. */
export interface IconProps extends AccessibilityProps {
  /** Icon name from the iconography registry or a custom icon component. */
  source: IconSource;
  /** Icon width and height in dp. Defaults to `24dp`. */
  size?: number;
  /** Icon color. Defaults to `colors.onSurfaceVariant`. */
  color?: string;
  /** Custom style for the icon container. */
  style?: StyleProp<ViewStyle>;
}
