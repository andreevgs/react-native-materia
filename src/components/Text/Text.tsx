import React from "react";
import { Text as RNText } from "react-native";
import { useMateriaColors, useMateriaTypography } from "../../core";
import { DEFAULT_MAX_FONT_SIZE_MULTIPLIER } from "./const";
import { MateriaTextProps } from "./types";

export const MateriaText = React.forwardRef<RNText, MateriaTextProps>(
  (
    {
      variant = "bodyMedium",
      maxFontSizeMultiplier = DEFAULT_MAX_FONT_SIZE_MULTIPLIER,
      style,
      ...props
    },
    ref,
  ) => {
    const typography = useMateriaTypography();
    const colors = useMateriaColors();

    return (
      <RNText
        ref={ref}
        style={[typography[variant], { color: colors.onSurface }, style]}
        maxFontSizeMultiplier={maxFontSizeMultiplier}
        {...props}
      />
    );
  },
);

MateriaText.displayName = "MateriaText";
