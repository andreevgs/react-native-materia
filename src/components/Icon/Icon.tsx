import { View } from "react-native";
import {
  useMateriaIconography,
  useMateriaColors,
  useMateriaTokens,
} from "../../core";
import { IconProps } from "./types";
import { getIconAccessibilityProps } from "./utils";

export const Icon = ({
  source: Source,
  size,
  color,
  style,
  accessibilityLabel,
  ...accessibilityProps
}: IconProps) => {
  const colors = useMateriaColors();
  const tokens = useMateriaTokens();
  const icons = useMateriaIconography();

  const iconColor = color ?? colors.onSurfaceVariant;
  const iconSize = size ?? tokens.iconSize["24dp"];

  const a11yProps = getIconAccessibilityProps(
    accessibilityLabel,
    accessibilityProps,
  );

  if (typeof Source === "string") {
    const Component = icons[Source];

    if (!Component) {
      if (__DEV__) {
        console.warn(
          `[Materia] Icon "${Source}" not found. Check your MateriaIconography.`,
        );
      }
      return (
        <View
          style={[{ width: iconSize, height: iconSize }, style]}
          {...a11yProps}
        />
      );
    }

    return (
      <Component
        color={iconColor}
        size={iconSize}
        style={style}
        {...a11yProps}
      />
    );
  }

  if (Source) {
    return (
      <Source color={iconColor} size={iconSize} style={style} {...a11yProps} />
    );
  }

  return null;
};
