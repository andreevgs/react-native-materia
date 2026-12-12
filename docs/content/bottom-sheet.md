# BottomSheet

Bottom sheets are surfaces anchored to the bottom edge of the screen that display supplementary content or contextual actions. The library exports a standard `BottomSheet` for inline containers and a portal-backed `ModalBottomSheet` with a dimmed backdrop scrim.

<!-- SLOT: DEMO_MAIN -->

<!-- SLOT: DEMO_MAIN_SMALL_SECONDARY -->

## Usage

Import `BottomSheet` from `react-native-materia` and place it at the bottom of your screen layout:

```tsx
import React, { useMemo } from "react";
import { StyleSheet, View } from "react-native";
import { BottomSheet, useMateriaTokens } from "react-native-materia";
import type { Tokens } from "react-native-materia/types";

export const Example = () => {
  const tokens = useMateriaTokens();
  const styles = useMemo(() => createStyles(tokens), [tokens]);

  return (
    <View style={styles.screen}>
      <BottomSheet>
        <View style={styles.content} />
      </BottomSheet>
    </View>
  );
};

const createStyles = (tokens: Tokens) =>
  StyleSheet.create({
    screen: {
      flex: 1,
      justifyContent: "flex-end",
    },
    content: {
      height: 104,
      padding: tokens.spacing.l,
    },
  });
```

## Variants

Bottom sheets are available as an inline standard sheet and a modal overlay sheet. Both share the same surface appearance, a width that adapts to the screen, and drag behavior.

### Standard

`BottomSheet` renders directly inside its parent layout container without a backdrop scrim, keeping surrounding screen controls interactive. Because `visible` defaults to `true`, it stays anchored persistently at the bottom of the layout without requiring visibility state.

<!-- SLOT: DEMO_STANDARD -->

```tsx
import React from "react";
import { View } from "react-native";
import { BottomSheet } from "react-native-materia";

export const StandardSheetExample = () => (
  <View style={styles.screen}>
    <BottomSheet>
      <View style={styles.content} />
    </BottomSheet>
  </View>
);
```

### Modal

`ModalBottomSheet` renders inside a portal host above all other screen content and dims underlying views with an animated scrim. Make sure the portal provider and host are mounted in your application tree (see [Portal](/about/portal)). When `onDismiss` is provided, users can close the sheet by dragging down, tapping the drag handle or scrim, pressing Escape on Web, or using the hardware back button on Android.

<!-- SLOT: DEMO_MODAL -->

```tsx
import React, { useState } from "react";
import { View } from "react-native";
import { Button, ModalBottomSheet } from "react-native-materia";

export const ModalSheetExample = () => {
  const [visible, setVisible] = useState(false);

  return (
    <>
      <Button mode="filled" onPress={() => setVisible(true)}>
        Open
      </Button>

      <ModalBottomSheet visible={visible} onDismiss={() => setVisible(false)}>
        <View style={styles.content} />
      </ModalBottomSheet>
    </>
  );
};
```

## Drag Handle

Both variants display a centered pill-shaped drag handle at the top of the sheet by default. When `onDismiss` is provided, the handle acts as a button with a 48dp vertical touch area that dismisses the sheet when pressed. Without `onDismiss`, it is a decorative indicator hidden from assistive technologies.

Set `showDragHandle` to `false` when the sheet supplies its own header or does not need a handle.

<!-- SLOT: DEMO_DRAG_HANDLE -->

```tsx
import React from "react";
import { View } from "react-native";
import { BottomSheet } from "react-native-materia";

export const NoDragHandleExample = () => (
  <View style={styles.screen}>
    <BottomSheet showDragHandle={false}>
      <View style={styles.content} />
    </BottomSheet>
  </View>
);
```

## Dismissal and Persistence

Passing `onDismiss` enables swipe-to-dismiss gestures in addition to control-based dismissal. Dragging the sheet downward past 40% of its height or flicking downward quickly invokes `onDismiss`. The sheet is controlled through `visible`, so set it to `false` inside `onDismiss` to play the exit animation and unmount the sheet. If `visible` stays `true`, the sheet springs back to its resting position.

Omitting `onDismiss` keeps the sheet persistent and disables gesture and backdrop dismissal. Downward drags meet rubber-band resistance and spring back to the resting position, the drag handle stays non-interactive, and the modal sheet ignores scrim taps, Escape presses, and Android back button events until `visible` is updated externally.

<!-- SLOT: DEMO_NON_DISMISSIBLE -->

```tsx
import React from "react";
import { View } from "react-native";
import { ModalBottomSheet } from "react-native-materia";

export const NonDismissibleExample = () => (
  <ModalBottomSheet visible>
    <View style={styles.content} />
  </ModalBottomSheet>
);
```

## Layout and Safe Area

On compact screens up to 640dp wide, bottom sheets span the full viewport width with at least 72dp of clearance from the top edge. On wider screens above 640dp, the sheet centers horizontally with 56dp horizontal and minimum top margins and caps its width at 640dp.

Both components integrate with `react-native-safe-area-context` to respect top and bottom safe area insets automatically. Bottom inset padding is applied inside the content container so actions stay clear of home indicators and gesture bars. When placing a standard `BottomSheet` inside a container shorter than the viewport, enable overflow clipping on that container so the extra space below the sheet stays hidden when it bounces upward.

## Accessibility

`ModalBottomSheet` exposes its surface as a modal dialog to assistive technologies and, when `onDismiss` is provided, also responds to Escape on Web and the hardware back button on Android. The interactive drag handle and the modal scrim are announced as buttons labeled "Close bottom sheet" by default, which can be localized via `dragHandleAccessibilityLabel` and `scrimAccessibilityLabel`.

## BottomSheet Props

The standard `BottomSheet` component accepts the following properties:

### children

`ReactNode`

Content rendered inside the bottom sheet container below the optional drag handle.

### visible

`boolean`

Controls whether the bottom sheet is shown. Setting `visible` to `false` animates the sheet out before unmounting it.

Default value: `true`

### onDismiss

`() => void`

Callback invoked when the user requests dismissal by dragging the sheet down or pressing the drag handle. Set `visible` to `false` inside it to close the sheet. Otherwise the sheet springs back. When omitted, swipe dismissal is disabled and the drag handle renders decoratively.

### showDragHandle

`boolean`

Controls whether the pill-shaped drag handle is displayed at the top of the sheet.

Default value: `true`

### dragHandleAccessibilityLabel

`string`

Accessibility label announced for the interactive drag handle button when `onDismiss` is provided.

Default value: `"Close bottom sheet"`

### style

`StyleProp<ViewStyle>`

Custom view styles applied to the bottom sheet surface container.

### zIndex

`number`

Stacking order applied to the outer bottom sheet wrapper container relative to sibling views.

## ModalBottomSheet Props

The `ModalBottomSheet` component accepts the following properties:

### children

`ReactNode`

Content rendered inside the modal bottom sheet container below the optional drag handle.

### visible

`boolean`

Controls whether the modal bottom sheet and its backdrop scrim are presented. Setting `visible` to `false` plays the exit animation before unmounting from the portal host.

### onDismiss

`() => void`

Callback invoked when the user requests dismissal via downward drag, drag handle press, scrim tap, Escape on Web, or the Android back button. Set `visible` to `false` inside it to close the sheet. Omitting `onDismiss` keeps the modal sheet open until `visible` is updated externally.

### hostName

`string`

Optional target `PortalHost` name where the modal sheet and scrim should be mounted. See [Portal](/about/portal) for named host configuration.

Default value: `"root"`

### showDragHandle

`boolean`

Controls whether the pill-shaped drag handle is displayed at the top of the sheet.

Default value: `true`

### dragHandleAccessibilityLabel

`string`

Accessibility label announced for the interactive drag handle button when `onDismiss` is provided.

Default value: `"Close bottom sheet"`

### scrimAccessibilityLabel

`string`

Accessibility label announced for the interactive backdrop scrim button when `onDismiss` is provided.

Default value: `"Close bottom sheet"`

### style

`StyleProp<ViewStyle>`

Custom view styles applied to the bottom sheet surface container.

## Types

Type definitions associated with `BottomSheet` and `ModalBottomSheet`:

### BottomSheetProps

Props accepted by the standalone standard `BottomSheet` component. The shape below lists the resolved public properties. Internal props are excluded.

```typescript
interface BottomSheetProps {
  children: ReactNode;
  visible?: boolean;
  onDismiss?: () => void;
  showDragHandle?: boolean;
  dragHandleAccessibilityLabel?: string;
  style?: StyleProp<ViewStyle>;
  zIndex?: number;
}
```

### ModalBottomSheetProps

Props accepted by the portal-backed `ModalBottomSheet` component.

```typescript
interface ModalBottomSheetProps
  extends Omit<BottomSheetProps, "zIndex" | "visible"> {
  visible: boolean;
  hostName?: string;
  scrimAccessibilityLabel?: string;
}
```
