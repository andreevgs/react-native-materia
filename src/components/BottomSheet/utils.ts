import Color from "color";
import { MateriaScheme, Tokens } from "../../core/theme/types";

export const getBottomSheetContainerStyle = (colors: MateriaScheme) => ({
  backgroundColor: colors.surfaceContainerLow,
});

export const getBottomSheetDragHandleStyle = (colors: MateriaScheme) => {
  const dragHandleColor = Color(colors.onSurfaceVariant)
    .alpha(0.4)
    .rgb()
    .string();

  return {
    backgroundColor: dragHandleColor,
  };
};

export const getBottomSheetShadowStyle = (
  tokens: Tokens,
  colors: MateriaScheme,
) => ({
  ...tokens.elevation.level1,
  shadowOffset: { width: 0, height: -1 },
  shadowColor: colors.shadow,
});

export const getScrimContainerStyle = (colors: MateriaScheme) => ({
  backgroundColor: Color(colors.scrim).alpha(0.32).rgb().string(),
});
