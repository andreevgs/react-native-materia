import React, {
  Children,
  isValidElement,
  cloneElement,
  ReactElement,
  useMemo,
} from "react";
import { View } from "react-native";
import { ListProps, ListItemProps } from "./types";
import { getListItemStyle, getListStyle } from "./utils";
import { useMateriaColors, useMateriaTokens } from "../../core";

export const ListComponent = ({
  children,
  style,
  variant = "standard",
  accessibilityRole = "list",
  ...props
}: ListProps) => {
  const colors = useMateriaColors();
  const tokens = useMateriaTokens();

  const listStyle = useMemo(
    () => getListStyle(variant, tokens),
    [variant, tokens],
  );
  const listItemStyle = useMemo(
    () => getListItemStyle(variant, tokens, colors),
    [variant, tokens, colors],
  );

  if (variant === "standard") {
    return (
      <View style={style} accessibilityRole={accessibilityRole} {...props}>
        {children}
      </View>
    );
  }

  const items = Children.toArray(children).filter(isValidElement);

  return (
    <View
      style={[listStyle, style]}
      accessibilityRole={accessibilityRole}
      {...props}
    >
      {items.map((child, index) => {
        const item = child as ReactElement<ListItemProps>;
        return cloneElement(item, {
          key: item.key ?? index,
          style: [listItemStyle, item.props.style],
        });
      })}
    </View>
  );
};
