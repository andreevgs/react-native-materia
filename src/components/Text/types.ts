import { TextProps } from "react-native";
import { TypographyVariant } from "../../core/typography/types";

/** Props for the MateriaText component. */
export interface MateriaTextProps extends TextProps {
  /** Typographic scale variant applied to the text. Defaults to `"bodyMedium"`. */
  variant?: TypographyVariant;
}
