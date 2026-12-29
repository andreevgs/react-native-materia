import { useMemo } from "react";
import { View, StyleSheet } from "react-native";
import { MateriaScheme } from "@materiakit/react-native/types";
import { useMateriaColors } from "@materiakit/react-native";

export const NavBarDivider = () => {
  const colors = useMateriaColors();
  const styles = useMemo(() => createStyle(colors), [colors]);
  return <View style={styles.divider} />;
};

const createStyle = (colors: MateriaScheme) =>
  StyleSheet.create({
    divider: {
      height: 1,
      width: "100%",
      backgroundColor: colors.outlineVariant,
    },
  });
