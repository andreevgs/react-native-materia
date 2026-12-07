import { useEffect, useMemo } from "react";
import { StyleSheet, Pressable } from "react-native";
import Animated, {
  useAnimatedStyle,
  withTiming,
  useSharedValue,
  Easing,
  interpolateColor,
} from "react-native-reanimated";

import { useMateriaColors, useMateriaTokens } from "../../core";
import { Tokens } from "../../types";
import {
  THUMB_OFFSET_UNSELECTED,
  THUMB_SIZE_PRESSED,
  THUMB_SIZE_SELECTED,
  THUMB_SIZE_UNSELECTED,
  THUMB_STRETCH_MAX,
  THUMB_TRAVEL,
  TRACK_BORDER_WIDTH,
  TRACK_HEIGHT,
  TRACK_VERTICAL_HIT_SLOP_INSETS,
  TRACK_WIDTH,
  webDisabledStyle,
  webTouchStyle,
} from "./const";
import { SwitchProps } from "./types";
import { getSwitchColors } from "./utils";

export const Switch = ({
  value,
  onValueChange,
  disabled = false,
  style,
  pressed,
  hitSlop,
  accessibilityRole = "switch",
  accessibilityState,
  onPressIn,
  onPressOut,
  ...rest
}: SwitchProps) => {
  const colors = useMateriaColors();
  const tokens = useMateriaTokens();
  const styles = useMemo(() => createStyles(tokens), [tokens]);

  const animationConfig = useMemo(
    () => ({
      duration: tokens.duration.medium1,
      easing: Easing.bezier(...tokens.easing.emphasized),
    }),
    [tokens],
  );

  const activeColors = useMemo(
    () => getSwitchColors(true, disabled, colors, tokens),
    [disabled, colors, tokens],
  );
  const inactiveColors = useMemo(
    () => getSwitchColors(false, disabled, colors, tokens),
    [disabled, colors, tokens],
  );

  const thumbPosition = useSharedValue(value ? 1 : 0);
  const pressedProgress = useSharedValue(pressed && !disabled ? 1 : 0);

  useEffect(() => {
    thumbPosition.value = withTiming(value ? 1 : 0, animationConfig);
  }, [value, thumbPosition, animationConfig]);

  useEffect(() => {
    if (disabled) {
      pressedProgress.value = withTiming(0, animationConfig);
    } else if (pressed !== undefined) {
      pressedProgress.value = withTiming(pressed ? 1 : 0, animationConfig);
    }
  }, [pressed, disabled, pressedProgress, animationConfig]);

  const animatedThumbStyle = useAnimatedStyle(() => {
    const baseSize =
      THUMB_SIZE_UNSELECTED +
      thumbPosition.value * (THUMB_SIZE_SELECTED - THUMB_SIZE_UNSELECTED);

    const baseLeft =
      thumbPosition.value * THUMB_TRAVEL + THUMB_OFFSET_UNSELECTED;

    const stretchProgress = Math.pow(
      Math.sin(thumbPosition.value * Math.PI),
      0.5,
    );
    const stretch = stretchProgress * THUMB_STRETCH_MAX;

    const height =
      baseSize + (THUMB_SIZE_PRESSED - baseSize) * pressedProgress.value;
    const width = height + stretch;

    const topOffset = (THUMB_SIZE_PRESSED - height) / 2;
    const sizeIncreaseWidth = width - baseSize;
    const adjustedLeft = baseLeft - sizeIncreaseWidth / 2;

    const backgroundColor = interpolateColor(
      thumbPosition.value,
      [0, 1],
      [inactiveColors.thumbColor, activeColors.thumbColor],
    );

    return {
      width,
      height,
      left: adjustedLeft,
      top: topOffset,
      backgroundColor,
    };
  });

  const animatedTrackStyle = useAnimatedStyle(() => {
    const backgroundColor = interpolateColor(
      thumbPosition.value,
      [0, 1],
      [inactiveColors.trackColor, activeColors.trackColor],
    );
    const borderColor = interpolateColor(
      thumbPosition.value,
      [0, 1],
      [inactiveColors.borderColor, activeColors.borderColor],
    );

    return {
      backgroundColor,
      borderColor,
    };
  });

  const resolvedHitSlop = hitSlop ?? TRACK_VERTICAL_HIT_SLOP_INSETS;

  return (
    <Pressable
      {...rest}
      onPress={() => onValueChange(!value)}
      disabled={disabled}
      hitSlop={resolvedHitSlop}
      accessibilityRole={accessibilityRole}
      accessibilityState={{
        ...accessibilityState,
        checked: value,
        disabled,
      }}
      onPressIn={(event) => {
        if (pressed === undefined) {
          pressedProgress.value = withTiming(1, animationConfig);
        }
        onPressIn?.(event);
      }}
      onPressOut={(event) => {
        if (pressed === undefined) {
          pressedProgress.value = withTiming(0, animationConfig);
        }
        onPressOut?.(event);
      }}
      style={[webTouchStyle, disabled && webDisabledStyle, style]}
    >
      <Animated.View style={[styles.track, animatedTrackStyle]}>
        <Animated.View style={[styles.thumb, animatedThumbStyle]} />
      </Animated.View>
    </Pressable>
  );
};

const createStyles = (tokens: Tokens) =>
  StyleSheet.create({
    track: {
      width: TRACK_WIDTH,
      height: TRACK_HEIGHT,
      borderRadius: tokens.shape.full,
      borderWidth: TRACK_BORDER_WIDTH,
      borderStyle: "solid",
    },
    thumb: {
      position: "absolute",
      borderRadius: tokens.shape.full,
    },
  });
