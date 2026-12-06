import React, { useEffect, useMemo, useRef } from "react";
import { View, StyleSheet } from "react-native";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
  Easing,
  interpolateColor,
} from "react-native-reanimated";
import { EdgeInsets, useSafeAreaInsets } from "react-native-safe-area-context";
import { AppBarProps } from "./types";
import { APP_BAR_HEIGHT } from "./const";
import { TextSlot } from "./TextSlot";
import { useMateriaColors, useMateriaTokens } from "../../core/MateriaProvider";
import { Tokens } from "../../types";

export const AppBar = ({
  leading,
  trailing,
  headline,
  subtitle,
  style,
  isScrolled = false,
}: AppBarProps) => {
  const colors = useMateriaColors();
  const tokens = useMateriaTokens();
  const insets = useSafeAreaInsets();

  const isFirstRender = useRef(true);
  const progress = useSharedValue(isScrolled ? 1 : 0);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      progress.value = isScrolled ? 1 : 0;
      return;
    }

    progress.value = withTiming(isScrolled ? 1 : 0, {
      duration: tokens.duration.medium1,
      easing: Easing.bezier(...tokens.easing.standard),
    });
  }, [isScrolled, tokens, progress]);

  const animatedStyle = useAnimatedStyle(() => {
    const backgroundColor = interpolateColor(
      progress.value,
      [0, 1],
      [colors.surface, colors.surfaceContainer],
    );
    return {
      backgroundColor,
    };
  }, [colors, progress]);

  const styles = useMemo(() => createStyles(tokens, insets), [tokens, insets]);

  return (
    <Animated.View style={[styles.container, animatedStyle, style]}>
      {leading && <View style={styles.leadingContainer}>{leading}</View>}

      <View style={styles.content}>
        <TextSlot
          content={headline}
          variant="titleLarge"
          color={colors.onSurface}
          accessibilityRole="header"
        />
        <TextSlot
          content={subtitle}
          variant="labelMedium"
          color={colors.onSurfaceVariant}
        />
      </View>

      {trailing && <View style={styles.trailingContainer}>{trailing}</View>}
    </Animated.View>
  );
};

const createStyles = (tokens: Tokens, insets: EdgeInsets) =>
  StyleSheet.create({
    container: {
      flexDirection: "row",
      alignItems: "center",
      columnGap: tokens.spacing.xs,
      width: "100%",
      minHeight: APP_BAR_HEIGHT + insets.top,
      paddingTop: insets.top,
      paddingHorizontal: tokens.spacing.xs,
    },
    leadingContainer: {
      justifyContent: "center",
      alignItems: "center",
      padding: tokens.spacing.xs,
    },
    content: {
      flex: 1,
    },
    trailingContainer: {
      flexDirection: "row",
      justifyContent: "flex-end",
      alignItems: "center",
      padding: tokens.spacing.xs,
      gap: tokens.spacing.xs,
    },
  });
