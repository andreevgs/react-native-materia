import { ReactNode } from "react";
import { StyleProp, ViewProps, ViewStyle } from "react-native";
import { TouchableRippleProps } from "../TouchableRipple/types";

/** Visual presentation variants for the list container. */
export type ListVariant = "standard" | "segmented";

/** Props for the List.Item sub-component. */
export interface ListItemProps extends Omit<TouchableRippleProps, "children"> {
  /** Primary text label displayed in the list item. */
  headline: string;
  /** Optional secondary descriptive text displayed below the headline. */
  supportingText?: string;
  /** Optional element rendered at the start of the list item. */
  leadingContent?: ReactNode;
  /** Optional element rendered at the end of the list item. */
  trailingContent?: ReactNode;
}

/** Props for the List container component. */
export interface ListProps extends Omit<ViewProps, "style" | "children"> {
  /** List items rendered inside the container. */
  children: ReactNode;
  /** Custom style for the outer list container. */
  style?: StyleProp<ViewStyle>;
  /** Visual presentation variant. Defaults to `"standard"`. */
  variant?: ListVariant;
}
