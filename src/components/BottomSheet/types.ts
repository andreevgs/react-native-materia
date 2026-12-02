import { ReactNode } from "react";
import { StyleProp, ViewStyle } from "react-native";

/** Parameters for the internal useBottomSheetMotion hook. */
export interface UseBottomSheetMotionParams {
  /** Whether the bottom sheet should be in its open resting position. */
  visible: boolean;
  /** Current viewport height in dp used as initial offscreen position before layout. */
  windowHeight: number;
  /** Whether swipe-to-dismiss gestures are allowed. */
  canDismiss: boolean;
  /** Callback invoked after the dismiss spring finishes. */
  onDismiss?: () => void;
  /** Callback invoked when a swipe gesture initiates dismissal. */
  onDismissStart?: () => void;
}

/** Props for the BottomSheetDragHandle sub-component. */
export interface BottomSheetDragHandleProps {
  /** Press handler invoked when the drag handle is interactive; renders decoratively when omitted. */
  onPress?: () => void;
  /** Accessibility label announced for the interactive drag handle button. */
  accessibilityLabel: string;
}

/** Internal props shared by BottomSheetCore across standard and modal variants. */
export interface BottomSheetCoreProps {
  /** Content rendered inside the bottom sheet container. */
  children: ReactNode;
  /** Internal visibility flag controlling open and close animations. Defaults to `true`. */
  visible?: boolean;
  /** Callback invoked when the bottom sheet is dismissed. */
  onDismiss?: () => void;
  /** Internal callback invoked when a swipe gesture initiates dismissal. */
  onDismissStart?: () => void;
  /** Internal callback invoked when an interactive drag handle is pressed. */
  onDragHandlePress?: () => void;
  /** Whether the optional MD3 drag handle is displayed. Defaults to `true`. */
  showDragHandle?: boolean;
  /** Accessibility label for the interactive drag handle. Defaults to `"Close bottom sheet"`. */
  dragHandleAccessibilityLabel?: string;
  /** Custom style applied to the bottom sheet surface container. */
  style?: StyleProp<ViewStyle>;
  /** Z-order of the bottom sheet wrapper container. */
  zIndex?: number;
  /** Internal flag indicating modal dialog semantics and full-height bottom alignment. Defaults to `false`. */
  isModal?: boolean;
}

/** Public props for the standalone standard BottomSheet component. */
export type BottomSheetProps = Omit<
  BottomSheetCoreProps,
  "visible" | "isModal" | "onDismissStart" | "onDragHandlePress"
>;

/** Minimal web keyboard event shape for Escape key handling without DOM lib dependency. */
export interface WebKeyEvent {
  /** Key identifier reported by the browser keyboard event. */
  key?: string;
}

/** Minimal global keyboard event target shape for web Escape key subscription. */
export interface WebKeyboardGlobal {
  /** Subscribes to global keydown events on web. */
  addEventListener?: (
    type: "keydown",
    listener: (event: WebKeyEvent) => void,
  ) => void;
  /** Unsubscribes from global keydown events on web. */
  removeEventListener?: (
    type: "keydown",
    listener: (event: WebKeyEvent) => void,
  ) => void;
}

/** Public props for the ModalBottomSheet component rendered inside a Portal. */
export interface ModalBottomSheetProps extends Omit<BottomSheetProps, "zIndex"> {
  /** Whether the modal bottom sheet is currently visible. */
  visible: boolean;
  /** Optional target portal host name. Defaults to `"root"`. */
  hostName?: string;
  /** Accessibility label for the background scrim button. Defaults to `"Close bottom sheet"`. */
  scrimAccessibilityLabel?: string;
}
