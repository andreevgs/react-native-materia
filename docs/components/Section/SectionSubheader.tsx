import { forwardRef } from "react";
import { MateriaText, MateriaTextProps } from "@materia/react-native";
import { Text as RNText } from "react-native";

export const SectionSubheader = forwardRef<RNText, MateriaTextProps>(
  (props, ref) => {
    return <MateriaText ref={ref} variant="titleLarge" {...props} />;
  },
);
