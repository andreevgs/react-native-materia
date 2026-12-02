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
  onDismissStart,
}: UseBottomSheetMotionParams) => {
  const translateY = useSharedValue(windowHeight);
  const dragOffset = useSharedValue(0);
  const sheetHeight = useSharedValue(0);

  const hasLaidOutRef = useRef(false);
  const visibleRef = useRef(visible);
  visibleRef.current = visible;
  const onDismissRef = useRef(onDismiss);
  onDismissRef.current = onDismiss;
  const onDismissStartRef = useRef(onDismissStart);
  onDismissStartRef.current = onDismissStart;
  const isDismissingFromGestureRef = useRef(false);

  const notifyDismiss = useCallback(() => {
    isDismissingFromGestureRef.current = false;
    onDismissRef.current?.();
  }, []);

  const notifyDismissStart = useCallback(() => {
    isDismissingFromGestureRef.current = true;
    onDismissStartRef.current?.();
  }, []);

  const dismiss = useCallback(() => {
    const targetY = sheetHeight.value > 0 ? sheetHeight.value : windowHeight;
    translateY.value = withSpring(
      targetY,
      BOTTOM_SHEET_SPRING_CONFIG,
      (finished) => {
        if (finished) runOnJS(notifyDismiss)();
      },
    );
  }, [sheetHeight, windowHeight, translateY, notifyDismiss]);

  useEffect(() => {
    if (!hasLaidOutRef.current) return;

    if (visible) {
      isDismissingFromGestureRef.current = false;
      translateY.value = withSpring(0, BOTTOM_SHEET_SPRING_CONFIG);
    } else if (!isDismissingFromGestureRef.current) {
      dismiss();
    }
  }, [visible, translateY, dismiss]);

  const handleLayout = useCallback(
    (event: LayoutChangeEvent) => {
      const { height } = event.nativeEvent.layout;
      if (height <= 0) return;

      sheetHeight.value = height;

      if (!hasLaidOutRef.current) {
        hasLaidOutRef.current = true;
        translateY.value = height;

        if (visibleRef.current) {
          translateY.value = withSpring(0, BOTTOM_SHEET_SPRING_CONFIG);
        } else {
          onDismissRef.current?.();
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
            runOnJS(notifyDismissStart)();
            translateY.value = withSpring(
              sheetHeight.value,
              {
                ...BOTTOM_SHEET_SPRING_CONFIG,
                velocity: event.velocityY,
              },
              (finished) => {
                if (finished) runOnJS(notifyDismiss)();
              },
            );
          } else {
            translateY.value = withSpring(0, {
              ...BOTTOM_SHEET_SPRING_CONFIG,
              velocity: event.velocityY,
            });
          }
        }),
    [
      canDismiss,
      dragOffset,
      translateY,
      sheetHeight,
      notifyDismissStart,
      notifyDismiss,
    ],
  );

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: translateY.value }],
  }));

  return {
    dismiss,
    handleLayout,
    panGesture,
    animatedStyle,
  };
};
