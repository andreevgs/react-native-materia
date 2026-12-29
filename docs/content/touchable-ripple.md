# TouchableRipple

TouchableRipple is a pressable surface primitive that renders interaction state layers and touch ripples. Built on top of standard `Pressable` props, it handles hover, focus-visible, and press feedback using native Android ripples when enabled or an SVG fallback across platforms.

<!-- SLOT: DEMO_MAIN -->

## Usage

Import `TouchableRipple` from `@materiakit/react-native` and wrap any content or surface component:

```tsx
import { useMemo } from "react";
import { StyleSheet } from "react-native";
import {
  TouchableRipple,
  MateriaText,
  useMateriaColors,
  useMateriaTokens,
} from "@materiakit/react-native";
import type { MateriaScheme, Tokens } from "@materiakit/react-native/types";

export const Example = () => {
  const colors = useMateriaColors();
  const tokens = useMateriaTokens();
  const styles = useMemo(() => createStyles(tokens, colors), [tokens, colors]);

  return (
    <TouchableRipple
      onPress={() => console.log("Pressed")}
      style={styles.surface}
    >
      <MateriaText variant="bodyLarge">Tap anywhere on surface</MateriaText>
    </TouchableRipple>
  );
};

const createStyles = (tokens: Tokens, colors: MateriaScheme) =>
  StyleSheet.create({
    surface: {
      padding: tokens.spacing.l,
      borderRadius: tokens.shape.large,
      backgroundColor: colors.surfaceContainer,
    },
  });
```

## Bounded and Borderless

Touchable surfaces can constrain their ripple effect to the element boundary or allow the wave to radiate freely beyond the container.

### Bounded

By default, the ripple animation is bounded and strictly clipped to the container shape and border radius.

<!-- SLOT: DEMO_BOUNDED -->

```tsx
<TouchableRipple style={styles.surface} onPress={() => {}}>
  <MateriaText variant="titleMedium">Bounded Surface</MateriaText>
</TouchableRipple>
```

### Borderless

Setting `borderless` to `true` allows the ripple to expand outside the component boundaries without clipping. This mode is ideal for circular icon buttons, floating avatars, and compact navigation targets.

<!-- SLOT: DEMO_BORDERLESS -->

```tsx
import { StyleSheet } from "react-native";
import { TouchableRipple, Icon } from "@materiakit/react-native";

const CIRCLE_SIZE = 48;

export const BorderlessRippleExample = () => (
  <TouchableRipple borderless style={styles.circle} onPress={() => {}}>
    <Icon source="settings-outline-rounded" />
  </TouchableRipple>
);

const styles = StyleSheet.create({
  circle: {
    width: CIRCLE_SIZE,
    height: CIRCLE_SIZE,
    borderRadius: CIRCLE_SIZE / 2,
    alignItems: "center",
    justifyContent: "center",
  },
});
```

## Custom Colors

By default, the ripple wave and state layers use the default content color of the active theme. You can provide any custom color string using the `rippleColor` prop. The component automatically computes the appropriate semi-transparent state layer opacities for hover, focus, and press states.

<!-- SLOT: DEMO_COLORS -->

```tsx
import { useMemo } from "react";
import { StyleSheet } from "react-native";
import {
  TouchableRipple,
  MateriaText,
  useMateriaColors,
  useMateriaTokens,
} from "@materiakit/react-native";
import type { MateriaScheme, Tokens } from "@materiakit/react-native/types";

export const ColoredRippleDemo = () => {
  const colors = useMateriaColors();
  const tokens = useMateriaTokens();
  const styles = useMemo(() => createStyles(tokens, colors), [tokens, colors]);

  return (
    <>
      <TouchableRipple
        rippleColor={colors.primary}
        style={[styles.card, styles.primaryCard]}
        onPress={() => {}}
      >
        <MateriaText variant="labelLarge" style={styles.primaryLabel}>
          Primary Color
        </MateriaText>
      </TouchableRipple>

      <TouchableRipple
        rippleColor={colors.error}
        style={[styles.card, styles.errorCard]}
        onPress={() => {}}
      >
        <MateriaText variant="labelLarge" style={styles.errorLabel}>
          Error Color
        </MateriaText>
      </TouchableRipple>
    </>
  );
};

const createStyles = (tokens: Tokens, colors: MateriaScheme) =>
  StyleSheet.create({
    card: {
      paddingHorizontal: tokens.spacing.l,
      paddingVertical: tokens.spacing.m,
      borderRadius: tokens.shape.medium,
    },
    primaryCard: {
      backgroundColor: colors.primaryContainer,
    },
    primaryLabel: {
      color: colors.onPrimaryContainer,
    },
    errorCard: {
      backgroundColor: colors.errorContainer,
    },
    errorLabel: {
      color: colors.onErrorContainer,
    },
  });
```

## State Layers

TouchableRipple incorporates the Material Design 3 interaction state model. On desktop browsers and pointer devices, hovering over the surface triggers a smooth 15ms transition to the hover state layer. When navigated via keyboard, the surface activates the focus state layer using standard focus-visible detection to prevent intrusive focus rings on mouse taps.

<!-- SLOT: DEMO_STATES -->

```tsx
<TouchableRipple style={styles.surface} disabled onPress={() => {}}>
  <MateriaText>Disabled Surface</MateriaText>
</TouchableRipple>
```

## Props

The `TouchableRipple` component accepts the following properties:

### borderless

`boolean`

Whether the ink ripple extends beyond the bounds of the container without clipping.

Default value: `false`

### rippleColor

`string`

Custom color applied to the ripple wave and interaction state layers. When omitted, the default content color of the active theme is used.

### disabled

`boolean`

Whether touch interactions, hover highlights, and keyboard focus are disabled.

Default value: `false`

### style

`StyleProp<ViewStyle>`

Custom view styles applied to the outer touchable container. Corner radii defined in this style are automatically extracted to clip inner state layers and ripple waves.

### contentContainerStyle

`StyleProp<ViewStyle>`

Custom view styles applied to the inner wrapper containing the children.

### children

`ReactNode`

The content elements rendered inside the touchable surface.

### useNativeEffect

`boolean`

Whether to use the native Android ripple effect on supported devices (Android API 21 and above). When set to `false`, the platform renders the cross-platform Reanimated soft-edge SVG ripple.

Default value: `true`

### contentPointerEvents

`ViewProps["pointerEvents"]`

Pointer events configuration applied to the inner content container.

Default value: `"none"`

### pressDelay

`number`

Delay in milliseconds before showing the ripple wave on touch down. Useful on touch screens to prevent ripples from triggering during scroll gestures.

Default value: `0` on web and Android when native ripple is enabled, `150` on iOS or when using the SVG fallback

## Inherited Props

In addition to the component-specific props above, `TouchableRippleProps` extends `Omit<PressableProps, "style">`, providing complete support for standard React Native interaction handlers such as `onPress`, `onLongPress`, `onPressIn`, `onPressOut`, `onHoverIn`, `onHoverOut`, `onFocus`, `onBlur`, `testID`, and accessibility attributes.

## Types

Type definitions associated with the `TouchableRipple` component:

### TouchableRippleProps

Interface defining all properties accepted by the `TouchableRipple` component.

```typescript
interface TouchableRippleProps extends Omit<PressableProps, "style"> {
  style?: StyleProp<ViewStyle>;
  contentContainerStyle?: StyleProp<ViewStyle>;
  children?: ReactNode;
  borderless?: boolean;
  rippleColor?: string;
  useNativeEffect?: boolean;
  contentPointerEvents?: ViewProps["pointerEvents"];
  pressDelay?: number;
}
```
