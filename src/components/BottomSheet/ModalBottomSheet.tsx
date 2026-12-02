import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { BackHandler, Platform, Pressable, StyleSheet } from "react-native";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from "react-native-reanimated";

import { Portal, useMateriaColors, useMateriaTokens } from "../../core";
import { BottomSheetCore } from "./BottomSheetCore";
import {
  BOTTOM_SHEET_DEFAULT_PORTAL_NAME,
  BOTTOM_SHEET_SCRIM_DEFAULT_ACCESSIBILITY_LABEL,
  webScrimStyle,
} from "./const";
import { ModalBottomSheetProps, WebKeyboardGlobal, WebKeyEvent } from "./types";
import { getScrimContainerStyle } from "./utils";

export const ModalBottomSheet = ({
  visible,
  hostName = BOTTOM_SHEET_DEFAULT_PORTAL_NAME,
  onDismiss,
  scrimAccessibilityLabel = BOTTOM_SHEET_SCRIM_DEFAULT_ACCESSIBILITY_LABEL,
  ...props
}: ModalBottomSheetProps) => {
  const [mounted, setMounted] = useState(visible);
  if (visible && !mounted) {
    setMounted(true);
  }

  const visibleRef = useRef(visible);
  visibleRef.current = visible;
  const onDismissRef = useRef(onDismiss);
  onDismissRef.current = onDismiss;
  const isDismissingFromGestureRef = useRef(false);

  const colors = useMateriaColors();
  const tokens = useMateriaTokens();
  const scrimOpacity = useSharedValue(0);

  const scrimContainerStyle = useMemo(
    () => getScrimContainerStyle(colors),
    [colors],
  );
  const scrimAnimatedContainerStyle = useAnimatedStyle(() => ({
    opacity: scrimOpacity.value,
  }));

  const animateScrim = useCallback(
    (toValue: number) => {
      scrimOpacity.value = withTiming(toValue, {
        duration: tokens.duration.medium1,
      });
    },
    [scrimOpacity, tokens.duration.medium1],
  );

  useEffect(() => {
    if (visible) {
      isDismissingFromGestureRef.current = false;
      animateScrim(1);
    } else if (mounted && !isDismissingFromGestureRef.current) {
      animateScrim(0);
    }
  }, [visible, mounted, animateScrim]);

  const handleRequestDismiss = useCallback(() => {
    onDismissRef.current?.();
  }, []);

  useEffect(() => {
    if (!visible) return;

    if (Platform.OS === "web") {
      const webGlobal = globalThis as typeof globalThis & WebKeyboardGlobal;
      const handleKeyDown = (event: WebKeyEvent) => {
        if (event.key === "Escape") handleRequestDismiss();
      };

      webGlobal.addEventListener?.("keydown", handleKeyDown);
      return () => webGlobal.removeEventListener?.("keydown", handleKeyDown);
    }

    const backHandler = BackHandler.addEventListener(
      "hardwareBackPress",
      () => {
        handleRequestDismiss();
        return true;
      },
    );

    return () => backHandler.remove();
  }, [visible, handleRequestDismiss]);

  const handleDismissStart = useCallback(() => {
    isDismissingFromGestureRef.current = true;
    animateScrim(0);
    onDismissRef.current?.();
  }, [animateScrim]);

  const handleSheetClosed = useCallback(() => {
    isDismissingFromGestureRef.current = false;
    if (!visibleRef.current) {
      setMounted(false);
    }
  }, []);

  if (!mounted) return null;

  return (
    <Portal hostName={hostName}>
      <Animated.View
        style={[
          styles.container,
          scrimContainerStyle,
          scrimAnimatedContainerStyle,
        ]}
        pointerEvents={visible ? "auto" : "none"}
      >
        <Pressable
          style={[styles.scrim, webScrimStyle]}
          onPress={handleRequestDismiss}
          accessibilityRole="button"
          accessibilityLabel={scrimAccessibilityLabel}
        />
      </Animated.View>

      <BottomSheetCore
        {...props}
        visible={visible}
        isModal
        onDismissStart={handleDismissStart}
        onDismiss={handleSheetClosed}
        onDragHandlePress={handleRequestDismiss}
        zIndex={2}
      />
    </Portal>
  );
};

const styles = StyleSheet.create({
  container: {
    ...StyleSheet.absoluteFillObject,
    zIndex: 1,
  },
  scrim: {
    ...StyleSheet.absoluteFillObject,
  },
});
