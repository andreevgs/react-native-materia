import { useMemo } from "react";
import { StyleSheet } from "react-native";
import { useMateriaTokens } from "@materiakit/react-native";
import { Tokens } from "@materiakit/react-native/types";
import { NavBarItem } from "./NavBarItem";
import { NavBarDivider } from "./NavBarDivider";
import { NavBarSubheader } from "./NavBarSubheader";
import { ScrollView } from "react-native-gesture-handler";

export const NavBar = () => {
  const tokens = useMateriaTokens();
  const styles = useMemo(() => createStyle(tokens), [tokens]);

  return (
    <ScrollView style={styles.navbar}>
      <NavBarSubheader>About</NavBarSubheader>
      <NavBarItem href="/about/getting-started" label="Getting Started" />
      <NavBarItem href="/about/provider" label="Provider" />
      <NavBarItem href="/about/theming" label="Theming" />
      <NavBarItem href="/about/tokens" label="Tokens" />
      <NavBarItem href="/about/typography" label="Typography" />
      <NavBarItem href="/about/iconography" label="Iconography" />
      <NavBarItem href="/about/portal" label="Portal" />

      <NavBarDivider />
      <NavBarSubheader>Components</NavBarSubheader>
      <NavBarItem href="/components/app-bar" label="App Bar" />
      <NavBarItem href="/components/bottom-sheet" label="Bottom Sheet" />
      <NavBarItem href="/components/button" label="Button" />
      <NavBarItem href="/components/chip" label="Chip" />
      <NavBarItem href="/components/icon-button" label="Icon Button" />
      <NavBarItem href="/components/icon" label="Icon" />
      <NavBarItem href="/components/list" label="List" />
      <NavBarItem href="/components/navigation-bar" label="Navigation Bar" />
      <NavBarItem href="/components/switch" label="Switch" />
      <NavBarItem href="/components/text" label="Text" />
      <NavBarItem href="/components/text-field" label="Text Field" />
      <NavBarItem
        href="/components/touchable-ripple"
        label="Touchable Ripple"
      />
    </ScrollView>
  );
};

const createStyle = (tokens: Tokens) =>
  StyleSheet.create({
    navbar: {
      maxWidth: 300,
      minWidth: 300,
      flex: 1,
      paddingHorizontal: tokens.spacing.m,
      paddingVertical: tokens.spacing.s,
    },
  });
