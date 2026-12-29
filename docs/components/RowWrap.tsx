import { useMemo } from "react";
import { StyleSheet, View, ViewProps } from "react-native";
import { useMateriaTokens } from "@materia/react-native";
import { Tokens } from "@materia/react-native/types";

export const RowWrap = ({ style, ...props }: ViewProps) => {
  const tokens = useMateriaTokens();
  const styles = useMemo(() => createStyles(tokens), [tokens]);

  return <View style={[styles.rowWrap, style]} {...props} />;
};

const createStyles = (tokens: Tokens) =>
  StyleSheet.create({
    rowWrap: {
      flexDirection: "row",
      gap: tokens.spacing.m,
      flexWrap: "wrap",
      flexShrink: 1,
    },
  });
