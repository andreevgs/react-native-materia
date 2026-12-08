import { StyleProp, ViewStyle, AccessibilityProps } from "react-native";

/** Props passed to built-in and custom Materia icon components. */
export interface MateriaIconProps extends AccessibilityProps {
  /** Tint color applied to the icon fill or stroke. */
  color: string;
  /** Icon width and height in dp. */
  size: number;
  /** Optional custom style applied to the icon container. */
  style?: StyleProp<ViewStyle>;
}
