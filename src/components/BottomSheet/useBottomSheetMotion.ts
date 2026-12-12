import { useCallback, useEffect, useMemo, useRef } from "react";
import { LayoutChangeEvent } from "react-native";
import { Gesture } from "react-native-gesture-handler";
import {
  runOnJS,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from "react-native-reanimated";

import {
  BOTTOM_SHEET_DISMISS_THRESHOLD,
  BOTTOM_SHEET_DISMISS_VELOCITY,
  BOTTOM_SHEET_OVERSCROLL_RESISTANCE,
  BOTTOM_SHEET_SPRING_CONFIG,
} from "./const";
import { UseBottomSheetMotionParams } from "./types";

export const useBottomSheetMotion = ({
  visible,
  windowHeight,
  canDismiss,
  onDismiss,
  onHidden,
  animateOnMount = true,
}: UseBottomSheetMotionParams) => {
  const translateY = useSharedValue(animateOnMount ? windowHeight : 0);
  const dragOffset = useSharedValue(0);
  const sheetHeight = useSharedValue(0);

  const hasLaidOutRef = useRef(false);
  const animateOnMountRef = useRef(animateOnMount);
  const visibleRef = useRef(visible);
  visibleRef.current = visible;
  const onDismissRef = useRef(onDismiss);
  onDismissRef.current = onDismiss;
  const onHiddenRef = useRef(onHidden);
  onHiddenRef.current = onHidden;
  const isDismissingFromGestureRef = useRef(false);

  const handleGestureDismiss = useCallback(() => {
    isDismissingFromGestureRef.current = true;
    onDismissRef.current?.();
  }, []);

  const handleExitFinished = useCallback(
    (finished: boolean) => {
      isDismissingFromGestureRef.current = false;
      if (!finished) return;

      if (visibleRef.current) {
        translateY.value = withSpring(0, BOTTOM_SHEET_SPRING_CONFIG);
      } else {
        onHiddenRef.current?.();
      }
    },
    [translateY],
  );

  useEffect(() => {
    if (!hasLaidOutRef.current) return;

    if (visible) {
      isDismissingFromGestureRef.current = false;
      translateY.value = withSpring(0, BOTTOM_SHEET_SPRING_CONFIG);
    } else if (!isDismissingFromGestureRef.current) {
      const targetY = sheetHeight.value > 0 ? sheetHeight.value : windowHeight;
      translateY.value = withSpring(
        targetY,
        BOTTOM_SHEET_SPRING_CONFIG,
        (finished) => {
          runOnJS(handleExitFinished)(Boolean(finished));
        },
      );
    }
  }, [visible, windowHeight, sheetHeight, translateY, handleExitFinished]);

  const handleLayout = useCallback(
    (event: LayoutChangeEvent) => {
      const { height } = event.nativeEvent.layout;
      if (height <= 0) return;

      sheetHeight.value = height;

      if (!hasLaidOutRef.current) {
        hasLaidOutRef.current = true;

        if (!animateOnMountRef.current) {
          if (!visibleRef.current) {
            onHiddenRef.current?.();
          }
          return;
        }

        translateY.value = height;

        if (visibleRef.current) {
          translateY.value = withSpring(0, BOTTOM_SHEET_SPRING_CONFIG);
        } else {
          onHiddenRef.current?.();
        }
      }
    },
    [sheetHeight, translateY],
  );

  const panGesture = useMemo(
    () =>
      Gesture.Pan()
        .onStart(() => {
          dragOffset.value = translateY.value;
        })
        .onUpdate((event) => {
          const newY = event.translationY + dragOffset.value;
          if (newY < 0 || !canDismiss) {
            translateY.value = newY * BOTTOM_SHEET_OVERSCROLL_RESISTANCE;
          } else {
            translateY.value = newY;
          }
        })
        .onEnd((event) => {
          const shouldDismiss =
            canDismiss &&
            sheetHeight.value > 0 &&
            (event.velocityY > BOTTOM_SHEET_DISMISS_VELOCITY ||
              translateY.value >
                sheetHeight.value * BOTTOM_SHEET_DISMISS_THRESHOLD);

          if (shouldDismiss) {
            runOnJS(handleGestureDismiss)();
            translateY.value = withSpring(
              sheetHeight.value,
              {
                ...BOTTOM_SHEET_SPRING_CONFIG,
                velocity: event.velocityY,
              },
              (finished) => {
                runOnJS(handleExitFinished)(Boolean(finished));
              },
            );
          } else {
            translateY.value = withSpring(0, {
              ...BOTTOM_SHEET_SPRING_CONFIG,
              velocity: event.velocityY,
            });
          }
        })
        .enabled(visible),
    [
      visible,
      dragOffset,
      translateY,
      canDismiss,
      sheetHeight,
      handleGestureDismiss,
      handleExitFinished,
    ],
  );

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: translateY.value }],
  }));

  return {
    handleLayout,
    panGesture,
    animatedStyle,
  };
};
