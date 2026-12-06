import React from "react";
import { MateriaText } from "../Text";
import { TextSlotProps } from "./types";

export const TextSlot = ({
  content,
  variant,
  color,
  accessibilityRole,
}: TextSlotProps) => {
  if (!content) return null;

  if (typeof content === "string") {
    return (
      <MateriaText
        variant={variant}
        style={{ color }}
        numberOfLines={1}
        accessibilityRole={accessibilityRole}
      >
        {content}
      </MateriaText>
    );
  }

  return <>{content}</>;
};
