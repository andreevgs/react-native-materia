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
import { absoluteFillStyle } from "../../core/const";
import { BottomSheetCore } from "./BottomSheetCore";
import {
  BOTTOM_SHEET_SCRIM_DEFAULT_ACCESSIBILITY_LABEL,
  webScrimStyle,
} from "./const";
import { ModalBottomSheetProps, WebKeyboardGlobal, WebKeyEvent } from "./types";
import { getScrimContainerStyle } from "./utils";

export const ModalBottomSheet = ({
  visible,
  hostName,
  onDismiss,
  scrimAccessibilityLabel = BOTTOM_SHEET_SCRIM_DEFAULT_ACCESSIBILITY_LABEL,
  ...props
}: ModalBottomSheetProps) => {
  const [mounted, setMounted] = useState(visible);
  if (visible && !mounted) {
    setMounted(true);
  }

  const onDismissRef = useRef(onDismiss);
  onDismissRef.current = onDismiss;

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

  useEffect(() => {
    if (!mounted) return;

    scrimOpacity.value = withTiming(visible ? 1 : 0, {
      duration: tokens.duration.medium1,
    });
  }, [visible, mounted, scrimOpacity, tokens.duration.medium1]);

  useEffect(() => {
    if (!visible || !onDismiss) return;

    const triggerDismiss = () => {
      onDismissRef.current?.();
    };

    if (Platform.OS === "web") {
      const webGlobal = globalThis as typeof globalThis & WebKeyboardGlobal;
      const handleKeyDown = (event: WebKeyEvent) => {
        if (event.key === "Escape") triggerDismiss();
      };

      webGlobal.addEventListener?.("keydown", handleKeyDown);
      return () => webGlobal.removeEventListener?.("keydown", handleKeyDown);
    }

    const backHandler = BackHandler.addEventListener(
      "hardwareBackPress",
      () => {
        triggerDismiss();
        return true;
      },
    );

    return () => backHandler.remove();
  }, [visible, onDismiss]);

  const handleHidden = useCallback(() => {
    setMounted(false);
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
          onPress={onDismiss}
          disabled={!onDismiss}
          accessibilityRole={onDismiss ? "button" : undefined}
          accessibilityLabel={onDismiss ? scrimAccessibilityLabel : undefined}
        />
      </Animated.View>

      <BottomSheetCore
        {...props}
        visible={visible}
        modal
        onDismiss={onDismiss}
        onHidden={handleHidden}
        zIndex={2}
      />
    </Portal>
  );
};

const styles = StyleSheet.create({
  container: {
    ...absoluteFillStyle,
    zIndex: 1,
  },
  scrim: {
    ...absoluteFillStyle,
  },
});
