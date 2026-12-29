# React Native Materia

React Native Materia is a React Native UI library built on the [Material Design 3 specification](https://m3.material.io/). It provides dynamic color schemes, design tokens, a fifteen-variant type scale, and UI-thread animated components for iOS, Android, and Web.

[![npm version](https://img.shields.io/npm/v/@materiakit/react-native.svg)](https://www.npmjs.com/package/@materiakit/react-native)
[![license](https://img.shields.io/npm/l/@materiakit/react-native.svg)](https://github.com/andreevgs/react-native-materia/blob/main/LICENSE)
[![documentation](https://img.shields.io/badge/docs-rn.materiakit.dev-6750A4)](https://rn.materiakit.dev)

Live documentation and interactive component showcase: [rn.materiakit.dev](https://rn.materiakit.dev).

<p align="center">
  <a href="https://rn.materiakit.dev">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/andreevgs/react-native-materia/main/.github/assets/preview-dark.jpg" />
      <source media="(prefers-color-scheme: light)" srcset="https://raw.githubusercontent.com/andreevgs/react-native-materia/main/.github/assets/preview-light.jpg" />
      <img alt="React Native Materia component showcase" src="https://raw.githubusercontent.com/andreevgs/react-native-materia/main/.github/assets/preview-light.jpg" width="100%" />
    </picture>
  </a>
</p>

## Overview

- Material Design 3 tokens for color, shape, elevation, typography, 8dp grid spacing, and motion
- Dynamic theming with `"light"`, `"dark"`, and `"system"` modes, three contrast levels, seed-color palette generation, and [Material Theme Builder](https://material-foundation.github.io/material-theme-builder/) import support
- UI-thread gestures, touch ripples, and state transitions built with `react-native-reanimated` and `react-native-gesture-handler`
- Built-in portal subsystem for overlays and a typed vector iconography registry
- Cross-platform support for iOS, Android, and Web

## Installation

Install the package:

```bash
npm install @materiakit/react-native
```

Install the required peer dependencies:

```bash
npm install react-native-reanimated react-native-gesture-handler react-native-safe-area-context react-native-svg
```

If you are using Expo:

```bash
npx expo install react-native-reanimated react-native-gesture-handler react-native-safe-area-context react-native-svg
```

## Quick Start

Wrap your root component with `SafeAreaProvider` and `MateriaProvider`. To support overlay components such as `ModalBottomSheet`, also wrap your content with `PortalProvider` and render a root `PortalHost`:

```tsx
import { SafeAreaProvider } from "react-native-safe-area-context";
import {
  MateriaProvider,
  PortalProvider,
  PortalHost,
  Button,
} from "@materiakit/react-native";

export default function App() {
  return (
    <SafeAreaProvider>
      <MateriaProvider>
        <PortalProvider>
          <Button mode="filled" icon="check-rounded" onPress={() => {}}>
            Save Changes
          </Button>
          <PortalHost />
        </PortalProvider>
      </MateriaProvider>
    </SafeAreaProvider>
  );
}
```

`MateriaProvider` wraps its children in `GestureHandlerRootView`, so no separate gesture handler root is required. Expo Router mounts `SafeAreaProvider` at the root automatically, so it can be omitted in Expo Router projects.

## Components

| Component | Description | Reference |
| --- | --- | --- |
| `AppBar` | Top app bars across small, medium, large, and search variants | [Docs](https://rn.materiakit.dev/components/app-bar) |
| `BottomSheet` | Standard and modal bottom sheets with gesture-driven snap points | [Docs](https://rn.materiakit.dev/components/bottom-sheet) |
| `Button` | Actions across elevated, filled, tonal, outlined, and text modes | [Docs](https://rn.materiakit.dev/components/button) |
| `Chip` | Assist, filter, input, and suggestion chips | [Docs](https://rn.materiakit.dev/components/chip) |
| `Icon` | Vector icons backed by a typed icon registry | [Docs](https://rn.materiakit.dev/components/icon) |
| `IconButton` | Compact icon-only actions with toggle and emphasis variants | [Docs](https://rn.materiakit.dev/components/icon-button) |
| `List` | Standard and segmented list items with leading and trailing slots | [Docs](https://rn.materiakit.dev/components/list) |
| `NavigationBar` | Bottom navigation bar for switching top-level destinations | [Docs](https://rn.materiakit.dev/components/navigation-bar) |
| `Switch` | Binary toggle control with animated thumb and optional icons | [Docs](https://rn.materiakit.dev/components/switch) |
| `Text` | `MateriaText` across all 15 MD3 typography roles | [Docs](https://rn.materiakit.dev/components/text) |
| `TextField` | Filled and outlined text inputs with labels, icons, and error states | [Docs](https://rn.materiakit.dev/components/text-field) |
| `TouchableRipple` | Press feedback with animated state layers and ripple effect | [Docs](https://rn.materiakit.dev/components/touchable-ripple) |

## Documentation

API references, theming guides, and interactive component demos are available at [rn.materiakit.dev](https://rn.materiakit.dev).

To run the documentation workspace locally:

```bash
npm run docs
```

## License

MIT © [andreevgs](https://github.com/andreevgs)
