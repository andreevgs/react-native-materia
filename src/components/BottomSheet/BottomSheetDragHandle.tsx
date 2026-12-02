import React, { useMemo } from "react";
import { Pressable, StyleSheet, View } from "react-native";

import { useMateriaColors, useMateriaTokens } from "../../core";
import { Tokens } from "../../core/theme/types";
import {
  DRAG_HANDLE_HEIGHT,
  DRAG_HANDLE_PADDING_VERTICAL,
  DRAG_HANDLE_WIDTH,
  webDragHandleInteractiveStyle,
} from "./const";
import { BottomSheetDragHandleProps } from "./types";
import { getBottomSheetDragHandleStyle } from "./utils";

export const BottomSheetDragHandle = ({
  onPress,
  accessibilityLabel,
}: BottomSheetDragHandleProps) => {
  const colors = useMateriaColors();
  const tokens = useMateriaTokens();

  const handleColorStyle = useMemo(
    () => getBottomSheetDragHandleStyle(colors),
    [colors],
  );
  const styles = useMemo(() => createStyles(tokens), [tokens]);

  if (onPress) {
    return (
      <Pressable
        onPress={onPress}
        accessibilityRole="button"
        accessibilityLabel={accessibilityLabel}
        style={[styles.container, webDragHandleInteractiveStyle]}
      >
        <View style={[styles.handle, handleColorStyle]} />
      </Pressable>
    );
  }

  return (
    <View
      style={styles.container}
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
    >
      <View style={[styles.handle, handleColorStyle]} />
    </View>
  );
};

const createStyles = (tokens: Tokens) =>
  StyleSheet.create({
    container: {
      width: "100%",
      alignItems: "center",
      paddingVertical: DRAG_HANDLE_PADDING_VERTICAL,
    },
    handle: {
      width: DRAG_HANDLE_WIDTH,
      height: DRAG_HANDLE_HEIGHT,
      borderRadius: tokens.shape.full,
    },
  });
