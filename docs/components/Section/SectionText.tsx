import { forwardRef } from "react";
import { MateriaText, MateriaTextProps } from "@materiakit/react-native";
import { Text as RNText } from "react-native";

export const SectionText = forwardRef<RNText, MateriaTextProps>(
  ({ style, ...props }, ref) => {
    return (
      <MateriaText
        ref={ref}
        variant="bodyLarge"
        style={style}
        {...props}
      />
    );
  },
);
