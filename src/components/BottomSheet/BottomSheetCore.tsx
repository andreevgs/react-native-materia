import React, { useMemo } from "react";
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
  BOTTOM_SHEET_OVERSCROLL_SPACER_HEIGHT,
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
  onHidden,
  showDragHandle = true,
  dragHandleAccessibilityLabel = BOTTOM_SHEET_DRAG_HANDLE_DEFAULT_ACCESSIBILITY_LABEL,
  zIndex,
  modal = false,
  animateOnMount = true,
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
  const canDismiss = Boolean(onDismiss);

  const { handleLayout, panGesture, animatedStyle } = useBottomSheetMotion({
    visible,
    windowHeight,
    canDismiss,
    onDismiss,
    onHidden,
    animateOnMount,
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
      createStyles(tokens, insets, isLargeScreen, modal, maxHeight, zIndex),
    [tokens, insets, isLargeScreen, modal, maxHeight, zIndex],
  );

  return (
    <View style={styles.wrapper} pointerEvents="box-none">
      <GestureDetector gesture={panGesture}>
        <Animated.View style={[styles.animatedContainer, animatedStyle]}>
          <View
            style={[styles.surface, shadowStyle, containerColorStyle, style]}
          >
            <View
              onLayout={handleLayout}
              role={modal ? "dialog" : undefined}
              accessibilityViewIsModal={modal}
              importantForAccessibility="yes"
              style={styles.sheet}
            >
              {showDragHandle && (
                <BottomSheetDragHandle
                  onPress={onDismiss}
                  accessibilityLabel={dragHandleAccessibilityLabel}
                />
              )}

              <View style={styles.content}>{children}</View>
            </View>

            <View pointerEvents="none" style={styles.overscrollSpacer} />
          </View>
        </Animated.View>
      </GestureDetector>
    </View>
  );
};

const createStyles = (
  tokens: Tokens,
  insets: EdgeInsets,
  isLargeScreen: boolean,
  modal: boolean,
  maxHeight: number,
  zIndex?: number,
) =>
  StyleSheet.create({
    wrapper: {
      width: "100%",
      alignItems: "center",
      paddingHorizontal: isLargeScreen ? BOTTOM_SHEET_LARGE_SCREEN_MARGIN : 0,
      zIndex,
      ...(modal ? { flex: 1, justifyContent: "flex-end" } : {}),
    },
    animatedContainer: {
      width: "100%",
      maxWidth: BOTTOM_SHEET_MAX_WIDTH,
      marginBottom: -BOTTOM_SHEET_OVERSCROLL_SPACER_HEIGHT,
    },
    surface: {
      width: "100%",
      borderBottomLeftRadius: 0,
      borderBottomRightRadius: 0,
      borderTopLeftRadius: tokens.shape.extraLarge,
      borderTopRightRadius: tokens.shape.extraLarge,
    },
    sheet: {
      width: "100%",
      maxHeight,
    },
    content: {
      flexShrink: 1,
      paddingBottom: insets.bottom,
    },
    overscrollSpacer: {
      height: BOTTOM_SHEET_OVERSCROLL_SPACER_HEIGHT,
    },
  });
