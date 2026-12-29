import React, { useMemo } from "react";
import {
  Platform,
  View,
  StyleSheet,
  ViewProps,
  ScrollView,
  StyleProp,
  ViewStyle,
} from "react-native";
import { useMateriaColors, useMateriaTokens } from "@materiakit/react-native";
import { MateriaScheme, Tokens } from "@materiakit/react-native/types";

interface FigureProps extends ViewProps {
  contentContainerStyle?: StyleProp<ViewStyle>;
}

export const Figure = ({
  style,
  contentContainerStyle,
  children,
  ...props
}: FigureProps) => {
  const tokens = useMateriaTokens();
  const colors = useMateriaColors();
  const styles = useMemo(() => createStyles(tokens, colors), [tokens, colors]);

  return (
    <View style={[styles.container, style]} {...props}>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={true}
        contentContainerStyle={[
          styles.scrollContainer,
          webScrollContainerStyle,
          contentContainerStyle,
        ]}
      >
        {children}
      </ScrollView>
    </View>
  );
};

const webScrollContainerStyle: ViewStyle = Platform.select({
  web: {
    minWidth: "min-content",
  },
  default: {},
}) as ViewStyle;

const createStyles = (tokens: Tokens, colors: MateriaScheme) =>
  StyleSheet.create({
    container: {
      borderWidth: 1,
      borderColor: colors.outline,
      borderRadius: 24,
      overflow: "hidden",
    },
    scrollContainer: {
      padding: tokens.spacing.xl,
      flexDirection: "column",
      flexGrow: 1,
      flexShrink: 1,
    },
  });
