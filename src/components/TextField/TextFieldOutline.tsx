import { useMemo } from "react";
import { View, StyleSheet } from "react-native";
import Animated, {
  useAnimatedStyle,
  interpolate,
  interpolateColor,
} from "react-native-reanimated";
import { useMateriaTokens } from "../../core";
import { absoluteFillStyle } from "../../core/const";
import { Tokens } from "../../core/theme/types";
import { TextFieldOutlineProps } from "./types";
import {
  INDICATOR_HEIGHT_ACTIVE,
  INDICATOR_HEIGHT_INACTIVE,
  LABEL_SCALE,
  NOTCH_PADDING,
  OUTLINED_NOTCH_LEAD_WIDTH,
} from "./const";

export const TextFieldOutline = ({
  populateAnim,
  activeAnim,
  labelWidth,
  indicatorColorInactive,
  indicatorColorActive,
  hasLabel,
}: TextFieldOutlineProps) => {
  const tokens = useMateriaTokens();
  const styles = useMemo(() => createStyles(tokens), [tokens]);

  const leftAnimatedStyle = useAnimatedStyle(() => {
    const width = interpolate(
      activeAnim.value,
      [0, 1],
      [INDICATOR_HEIGHT_INACTIVE, INDICATOR_HEIGHT_ACTIVE],
    );
    return {
      borderTopWidth: width,
      borderBottomWidth: width,
      borderLeftWidth: width,
      borderRightWidth: 0,
    };
  });

  const rightAnimatedStyle = useAnimatedStyle(() => {
    const width = interpolate(
      activeAnim.value,
      [0, 1],
      [INDICATOR_HEIGHT_INACTIVE, INDICATOR_HEIGHT_ACTIVE],
    );
    return {
      borderTopWidth: width,
      borderBottomWidth: width,
      borderRightWidth: width,
      borderLeftWidth: 0,
    };
  });

  const borderColorAnim = useAnimatedStyle(() => ({
    borderColor: interpolateColor(
      activeAnim.value,
      [0, 1],
      [indicatorColorInactive, indicatorColorActive],
    ),
  }));

  const notchStyle = useAnimatedStyle(() => {
    const notchWidth = hasLabel
      ? interpolate(
          populateAnim.value,
          [0, 1],
          [0, labelWidth.value * LABEL_SCALE + NOTCH_PADDING],
        )
      : 0;

    const activeWidth = interpolate(
      activeAnim.value,
      [0, 1],
      [INDICATOR_HEIGHT_INACTIVE, INDICATOR_HEIGHT_ACTIVE],
    );
    const topWidth = interpolate(
      populateAnim.value,
      [0, 0.5, 1],
      [activeWidth, activeWidth, 0],
    );

    return {
      width: notchWidth,
      borderTopWidth: topWidth,
      borderBottomWidth: activeWidth,
      borderLeftWidth: 0,
      borderRightWidth: 0,
    };
  });

  return (
    <View
      style={styles.container}
      pointerEvents="none"
      importantForAccessibility="no-hide-descendants"
      accessibilityElementsHidden={true}
    >
      <Animated.View
        style={[styles.left, leftAnimatedStyle, borderColorAnim]}
      />
      <Animated.View style={[borderColorAnim, notchStyle]} />
      <Animated.View
        style={[styles.right, rightAnimatedStyle, borderColorAnim]}
      />
    </View>
  );
};

const createStyles = (tokens: Tokens) =>
  StyleSheet.create({
    container: {
      ...absoluteFillStyle,
      flexDirection: "row",
    },
    left: {
      width: OUTLINED_NOTCH_LEAD_WIDTH,
      borderTopLeftRadius: tokens.shape.extraSmall,
      borderBottomLeftRadius: tokens.shape.extraSmall,
    },
    right: {
      flex: 1,
      borderTopRightRadius: tokens.shape.extraSmall,
      borderBottomRightRadius: tokens.shape.extraSmall,
    },
  });
