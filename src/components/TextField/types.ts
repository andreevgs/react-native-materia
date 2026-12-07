import { StyleProp, TextInputProps, TextStyle, ViewStyle } from "react-native";
import { IconSource } from "../../types";
import { SharedValue } from "react-native-reanimated";

/** Visual presentation modes for the TextField component. */
export type TextFieldMode = "filled" | "outlined";

/** Props for the TextField component (controlled via `value`). */
export interface TextFieldProps extends Omit<
  TextInputProps,
  "style" | "defaultValue"
> {
  /** Visual presentation mode. Defaults to `"filled"`. */
  mode?: TextFieldMode;
  /** Floating label text describing the input field. */
  label?: string;
  /** Helper or error message displayed below the input container. */
  supportingText?: string;
  /** Optional leading icon rendered before the input area. */
  leadingIcon?: IconSource;
  /** Optional trailing icon rendered after the input area. */
  trailingIcon?: IconSource;
  /** Whether the input is disabled and non-interactive. Defaults to `false`. */
  disabled?: boolean;
  /** Whether the input is in an error state. Defaults to `false`. */
  error?: boolean;
  /** Custom style for the outer wrapper view. */
  style?: StyleProp<ViewStyle>;
  /** Custom style for the interactive field container. */
  containerStyle?: StyleProp<ViewStyle>;
  /** Custom style for the underlying TextInput element. */
  inputStyle?: StyleProp<TextStyle>;
  /** Custom style for the floating label text. */
  labelStyle?: StyleProp<TextStyle>;
}

/** Resolved color configuration for the current TextField state. */
export interface TextFieldStyleConfig {
  /** Background color of the field container. */
  containerColor: string;
  /** Indicator or outline stroke color when unfocused. */
  indicatorColorInactive: string;
  /** Indicator or outline stroke color when focused. */
  indicatorColorActive: string;
  /** Color of the floating label text. */
  labelColor: string;
  /** Color of the entered input text. */
  inputColor: string;
  /** Color of the supporting text below the container. */
  supportingTextColor: string;
  /** Tint color for leading and trailing icons. */
  iconColor: string;
  /** Color of the text cursor and selection caret. */
  caretColor: string;
}

/** Props for the animated floating label sub-component. */
export interface TextFieldLabelProps {
  /** Text displayed as the floating label. */
  label: string;
  /** Shared animation progress (`0` resting, `1` floating). */
  populateAnim: SharedValue<number>;
  /** Resolved color of the label text. */
  labelColor: string;
  /** Optional custom style for the label text. */
  labelStyle?: StyleProp<TextStyle>;
  /** Shared value storing the measured resting label width in dp. */
  labelWidth: SharedValue<number>;
  /** Visual presentation mode of the parent TextField. */
  mode: TextFieldMode;
  /** Whether the parent TextField renders a leading icon. */
  hasLeadingIcon: boolean;
}

/** Props for the outlined border and label notch sub-component. */
export interface TextFieldOutlineProps {
  /** Shared animation progress (`0` resting, `1` floating) driving the notch. */
  populateAnim: SharedValue<number>;
  /** Shared animation progress (`0` unfocused, `1` focused) driving stroke width and color. */
  activeAnim: SharedValue<number>;
  /** Shared value storing the measured resting label width in dp. */
  labelWidth: SharedValue<number>;
  /** Outline stroke color when unfocused. */
  indicatorColorInactive: string;
  /** Outline stroke color when focused. */
  indicatorColorActive: string;
  /** Whether the parent TextField displays a floating label. */
  hasLabel: boolean;
}

/** Props for the filled-mode bottom active indicator sub-component. */
export interface TextFieldIndicatorProps {
  /** Shared animation progress (`0` unfocused, `1` focused) driving height and color. */
  activeAnim: SharedValue<number>;
  /** Indicator color when unfocused. */
  indicatorColorInactive: string;
  /** Indicator color when focused. */
  indicatorColorActive: string;
}

/** Props for the animated supporting text sub-component. */
export interface TextFieldSupportingTextProps {
  /** Supporting or error text to display below the field. */
  supportingText?: string;
  /** Resolved color of the supporting text. */
  supportingTextColor: string;
}
