import { PressableProps, StyleProp, ViewStyle } from "react-native";

/** Props for the Switch component. */
export interface SwitchProps extends Omit<
  PressableProps,
  "style" | "children" | "onPress"
> {
  /** Active toggle state of the switch. */
  value: boolean;
  /** Callback invoked when the switch is toggled, receiving the new boolean state. */
  onValueChange: (value: boolean) => void;
  /** Whether interaction is disabled. Defaults to `false`. */
  disabled?: boolean;
  /** Custom style for the outer pressable container. */
  style?: StyleProp<ViewStyle>;
  /** Optional external override for the pressed thumb expansion state. */
  pressed?: boolean;
}

/** Resolved color configuration for the current Switch state. */
export interface SwitchStyleConfig {
  /** Background color of the switch track. */
  trackColor: string;
  /** Background color of the switch thumb. */
  thumbColor: string;
  /** Border stroke color of the switch track. */
  borderColor: string;
}
