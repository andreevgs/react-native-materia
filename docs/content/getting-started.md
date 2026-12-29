# Getting Started

React Native Materia is a UI component library for React Native implementing [Material Design 3](https://m3.material.io/). Install the package and its peer dependencies, then wrap your root component in `MateriaProvider` to configure theming, typography, and iconography.

## Installation

Install the package into your project using your package manager of choice:

```bash
npm install @materiakit/react-native
```

```bash
yarn add @materiakit/react-native
```

```bash
pnpm add @materiakit/react-native
```

## Peer Dependencies

React Native Materia requires several peer dependencies for animations, gesture handling, safe area insets, and vector iconography:

```bash
npm install react-native-reanimated react-native-gesture-handler react-native-safe-area-context react-native-svg
```

```bash
yarn add react-native-reanimated react-native-gesture-handler react-native-safe-area-context react-native-svg
```

```bash
pnpm add react-native-reanimated react-native-gesture-handler react-native-safe-area-context react-native-svg
```

If you are using Expo, install matching dependency versions with:

```bash
npx expo install react-native-reanimated react-native-gesture-handler react-native-safe-area-context react-native-svg
```

## Setup

Wrap your application's root component with `SafeAreaProvider` and `MateriaProvider`. To support overlay components such as `ModalBottomSheet`, also wrap your content with `PortalProvider` and render a root `PortalHost`:

```tsx
import { SafeAreaProvider } from "react-native-safe-area-context";
import {
  MateriaProvider,
  PortalProvider,
  PortalHost,
} from "@materiakit/react-native";
import { MainNavigation } from "./navigation";

export default function App() {
  return (
    <SafeAreaProvider>
      <MateriaProvider>
        <PortalProvider>
          <MainNavigation />
          <PortalHost />
        </PortalProvider>
      </MateriaProvider>
    </SafeAreaProvider>
  );
}
```

`SafeAreaProvider` supplies the device insets used by `AppBar`, `NavigationBar`, and `BottomSheet`. Expo Router already mounts a `SafeAreaProvider` at the root, so in Expo Router projects you can omit it.

`MateriaProvider` wraps its children in `GestureHandlerRootView` with full-screen flex layout, so no separate gesture handler root wrapper is required.

## Usage

You can now import and use any pre-built component across your application:

```tsx
import { View, StyleSheet } from "react-native";
import { Button } from "@materiakit/react-native";

export const Example = () => {
  return (
    <View style={styles.container}>
      <Button mode="filled" icon="check-rounded" onPress={() => {}}>
        Save Changes
      </Button>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 16,
  },
});
```

## Core Architecture

The core module establishes the foundational architecture for the entire library. Through `MateriaProvider`, components gain synchronized access to dynamic color themes, design tokens, typography scales, icon registries, and overlay portals.

### Provider

The root provider orchestrates global theme modes (`"system"`, `"light"`, `"dark"`), contrast levels (`"standard"`, `"medium"`, `"high"`), gesture handling, and context hooks like `useMateriaColors` and `useMateriaTokens`.

Read more in the [Provider](/about/provider) documentation.

### Theming

Theming is fully customizable and compatible with [Material Theme Builder](https://material-foundation.github.io/material-theme-builder/). You can import exported themes directly as typed JavaScript or TypeScript modules, or generate balanced color schemes programmatically from a single seed color.

Read more in the [Theming](/about/theming) documentation.

### Design Tokens

All layout metrics, spacings, elevation levels, and motion curves adhere to the Material Design 3 specification. Tokens cover the 8dp spacing grid, corner radius scales from extra small to full stadium, platform-tuned shadow elevations, and interaction state opacities.

Read more in the [Tokens](/about/tokens) documentation.

### Typography

Text styling is governed by the standard MD3 type scale across fifteen variants spanning display, headline, title, body, and label roles. The typography generator allows configuring custom brand and plain fonts while resolving cross-platform vertical rhythm differences on Android.

Read more in the [Typography](/about/typography) documentation.

### Iconography

Icons are managed globally through a unified iconography registry bundled with standard MD3 rounded symbols. You can customize the look of library components or extend the default set with custom SVG icons while enjoying complete TypeScript type safety and autocompletion.

Read more in the [Iconography](/about/iconography) documentation.

### Portal System

Overlay components such as `ModalBottomSheet` rely on the portal architecture. The `Portal` and `PortalHost` primitives render floating elements at the top of the view hierarchy, avoiding parent clipping and z-index conflicts.

Read more in the [Portal](/about/portal) documentation.
