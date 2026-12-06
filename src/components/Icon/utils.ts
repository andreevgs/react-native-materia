import { AccessibilityProps, Platform } from "react-native";

export const getIconAccessibilityProps = (
  accessibilityLabel?: string,
  accessibilityProps?: AccessibilityProps,
) => {
  const label = accessibilityLabel ?? accessibilityProps?.["aria-label"];
  const isAccessible = !!label;

  const {
    accessible: _accessible,
    accessibilityElementsHidden: _accessibilityElementsHidden,
    importantForAccessibility: _importantForAccessibility,
    ...restA11yProps
  } = accessibilityProps ?? {};

  return Platform.select({
    web: {
      "aria-hidden": !isAccessible,
      ...(isAccessible
        ? {
            "aria-label": label,
            role: "img" as const,
          }
        : {}),
      ...restA11yProps,
    },
    default: {
      ...restA11yProps,
      accessible: isAccessible,
      accessibilityLabel: label,
      accessibilityElementsHidden: !isAccessible,
      importantForAccessibility: isAccessible
        ? ("yes" as const)
        : ("no-hide-descendants" as const),
    },
  });
};
