import { Platform } from "react-native";
import { generateMateriaTypography } from "@materiakit/react-native";

const FONT_FAMILY_REGULAR = "Roboto_400Regular";
const FONT_FAMILY_MEDIUM = "Roboto_500Medium";

const typefaceStaticFonts = {
  fontFamilyRegular: FONT_FAMILY_REGULAR,
  fontFamilyMedium: FONT_FAMILY_MEDIUM,
};

export const typography = generateMateriaTypography({
  brand: { fontFamily: typefaceStaticFonts },
  plain: { fontFamily: typefaceStaticFonts },
  fixVerticalRhythm: true,
});

export const monospaceFont = Platform.select({
  ios: "Menlo",
  android: "monospace",
  default: "Consolas, Monaco, 'Courier New', monospace",
});
