import { forwardRef } from "react";
import { MateriaText, MateriaTextProps } from "@materia/react-native";
import { Text as RNText } from "react-native";

export const SectionHeader = forwardRef<RNText, MateriaTextProps>(
  ({ style, ...props }, ref) => {
    return (
      <MateriaText
        ref={ref}
        variant="headlineMedium"
        style={style}
        {...props}
      />
    );
  },
);
