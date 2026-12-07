import { StyleSheet } from "react-native";
import Animated, {
  useAnimatedStyle,
  interpolate,
  interpolateColor,
} from "react-native-reanimated";
import { TextFieldIndicatorProps } from "./types";
import { INDICATOR_HEIGHT_ACTIVE, INDICATOR_HEIGHT_INACTIVE } from "./const";

export const TextFieldIndicator = ({
  activeAnim,
  indicatorColorInactive,
  indicatorColorActive,
}: TextFieldIndicatorProps) => {
  const indicatorAnimatedStyle = useAnimatedStyle(() => {
    return {
      height: interpolate(
        activeAnim.value,
        [0, 1],
        [INDICATOR_HEIGHT_INACTIVE, INDICATOR_HEIGHT_ACTIVE],
      ),
      backgroundColor: interpolateColor(
        activeAnim.value,
        [0, 1],
        [indicatorColorInactive, indicatorColorActive],
      ),
    };
  });

  return (
    <Animated.View
      importantForAccessibility="no-hide-descendants"
      accessibilityElementsHidden={true}
      style={[styles.activeIndicator, indicatorAnimatedStyle]}
    />
  );
};

const styles = StyleSheet.create({
  activeIndicator: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
  },
});
