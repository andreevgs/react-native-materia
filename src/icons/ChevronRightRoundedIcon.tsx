import React from "react";
import Svg, { Path } from "react-native-svg";
import { MateriaIconProps } from "./types";

export const ChevronRightRoundedIcon = ({
  color,
  size,
  style,
  ...props
}: MateriaIconProps) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" style={style} {...props}>
    <Path
      d="M12.6 12L8.7 8.1q-.275-.275-.275-.7t.275-.7t.7-.275t.7.275l4.6 4.6q.15.15.213.325t.062.375t-.062.375t-.213.325l-4.6 4.6q-.275.275-.7.275t-.7-.275t-.275-.7t.275-.7z"
      fill={color}
    />
  </Svg>
);
