import React, { useCallback, useMemo } from "react";
import { StyleSheet, useWindowDimensions, View } from "react-native";
import { GestureDetector } from "react-native-gesture-handler";
import Animated from "react-native-reanimated";
import { EdgeInsets, useSafeAreaInsets } from "react-native-safe-area-context";

import { useMateriaColors, useMateriaTokens } from "../../core";
import { Tokens } from "../../core/theme/types";
import { BottomSheetDragHandle } from "./BottomSheetDragHandle";
import {
  BOTTOM_SHEET_DRAG_HANDLE_DEFAULT_ACCESSIBILITY_LABEL,
  BOTTOM_SHEET_LARGE_SCREEN_MARGIN,
  BOTTOM_SHEET_MAX_WIDTH,
  BOTTOM_SHEET_OVERSCROLL_SKIRT_HEIGHT,
  BOTTOM_SHEET_TOP_MARGIN,
} from "./const";
import { BottomSheetCoreProps } from "./types";
import { useBottomSheetMotion } from "./useBottomSheetMotion";
import {
  getBottomSheetContainerStyle,
  getBottomSheetShadowStyle,
} from "./utils";

export const BottomSheetCore = ({
  children,
  visible = true,
  style,
  onDismiss,
  onDismissStart,
  onDragHandlePress,
  showDragHandle = true,
  dragHandleAccessibilityLabel = BOTTOM_SHEET_DRAG_HANDLE_DEFAULT_ACCESSIBILITY_LABEL,
  zIndex,
  isModal = false,
}: BottomSheetCoreProps) => {
  const colors = useMateriaColors();
  const tokens = useMateriaTokens();
  const insets = useSafeAreaInsets();
  const { width: windowWidth, height: windowHeight } = useWindowDimensions();

  const isLargeScreen = windowWidth > BOTTOM_SHEET_MAX_WIDTH;
  const topMargin = Math.max(
    insets.top,
    isLargeScreen ? BOTTOM_SHEET_LARGE_SCREEN_MARGIN : BOTTOM_SHEET_TOP_MARGIN,
  );
  const maxHeight = Math.max(0, windowHeight - topMargin);
  const canDismiss = Boolean(onDismiss || onDragHandlePress);

  const { dismiss, handleLayout, panGesture, animatedStyle } =
    useBottomSheetMotion({
      visible,
      windowHeight,
      canDismiss,
      onDismiss,
      onDismissStart,
    });

  const containerColorStyle = useMemo(
    () => getBottomSheetContainerStyle(colors),
    [colors],
  );
  const shadowStyle = useMemo(
    () => getBottomSheetShadowStyle(tokens, colors),
    [tokens, colors],
  );
  const styles = useMemo(
    () =>
      createStyles(tokens, insets, isLargeScreen, isModal, maxHeight, zIndex),
    [tokens, insets, isLargeScreen, isModal, maxHeight, zIndex],
  );

  const handleDragHandlePress = useCallback(() => {
    if (onDragHandlePress) {
      onDragHandlePress();
    } else if (onDismiss) {
      dismiss();
    }
  }, [onDragHandlePress, onDismiss, dismiss]);

  return (
    <View style={styles.wrapper} pointerEvents="box-none">
      <GestureDetector gesture={panGesture}>
        <Animated.View style={[styles.animatedContainer, animatedStyle]}>
          <View
            onLayout={handleLayout}
            role={isModal ? "dialog" : undefined}
            accessibilityViewIsModal={isModal}
            importantForAccessibility="yes"
            style={[styles.container, shadowStyle, containerColorStyle, style]}
          >
            {showDragHandle && (
              <BottomSheetDragHandle
                onPress={canDismiss ? handleDragHandlePress : undefined}
                accessibilityLabel={dragHandleAccessibilityLabel}
              />
            )}

            <View style={styles.content}>{children}</View>
          </View>

          <View
            pointerEvents="none"
            style={[styles.overscrollSkirt, containerColorStyle]}
          />
        </Animated.View>
      </GestureDetector>
    </View>
  );
};

const createStyles = (
  tokens: Tokens,
  insets: EdgeInsets,
  isLargeScreen: boolean,
  isModal: boolean,
  maxHeight: number,
  zIndex?: number,
) =>
  StyleSheet.create({
    wrapper: {
      width: "100%",
      alignItems: "center",
      paddingHorizontal: isLargeScreen ? BOTTOM_SHEET_LARGE_SCREEN_MARGIN : 0,
      zIndex,
      ...(isModal ? { flex: 1, justifyContent: "flex-end" } : {}),
    },
    animatedContainer: {
      width: "100%",
      maxWidth: BOTTOM_SHEET_MAX_WIDTH,
    },
    container: {
      width: "100%",
      maxHeight,
      borderBottomLeftRadius: 0,
      borderBottomRightRadius: 0,
      borderTopLeftRadius: tokens.shape.extraLarge,
      borderTopRightRadius: tokens.shape.extraLarge,
    },
    content: {
      flexShrink: 1,
      paddingBottom: insets.bottom,
    },
    overscrollSkirt: {
      width: "100%",
      height: BOTTOM_SHEET_OVERSCROLL_SKIRT_HEIGHT,
      marginBottom: -BOTTOM_SHEET_OVERSCROLL_SKIRT_HEIGHT,
    },
  });
