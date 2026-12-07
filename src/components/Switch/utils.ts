import Color from "color";
import { MateriaScheme, Tokens } from "../../types";
import { SwitchStyleConfig } from "./types";

export const getSwitchColors = (
  value: boolean,
  disabled: boolean,
  colors: MateriaScheme,
  tokens: Tokens,
): SwitchStyleConfig => {
  if (disabled) {
    const disabledContainer = Color(colors.onSurface)
      .alpha(tokens.stateOpacity.disabledContainer)
      .rgb()
      .string();

    if (value) {
      return {
        trackColor: disabledContainer,
        thumbColor: colors.surface,
        borderColor: "transparent",
      };
    }

    return {
      trackColor: Color(colors.surfaceContainerHighest)
        .alpha(tokens.stateOpacity.disabledContainer)
        .rgb()
        .string(),
      thumbColor: Color(colors.onSurface)
        .alpha(tokens.stateOpacity.disabledContent)
        .rgb()
        .string(),
      borderColor: disabledContainer,
    };
  }

  if (value) {
    return {
      trackColor: colors.primary,
      thumbColor: colors.onPrimary,
      borderColor: colors.primary,
    };
  }

  return {
    trackColor: colors.surfaceContainerHighest,
    thumbColor: colors.outline,
    borderColor: colors.outline,
  };
};
