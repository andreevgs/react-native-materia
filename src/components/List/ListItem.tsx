import React, { useMemo } from "react";
import { StyleSheet, View } from "react-native";
import { TouchableRipple } from "../TouchableRipple";
import { MateriaText } from "../Text";
import { LIST_ITEM_MIN_HEIGHT } from "./const";
import { ListItemProps } from "./types";
import { useMateriaColors, useMateriaTokens } from "../../core";
import { MateriaScheme, Tokens } from "../../core/theme/types";

export const ListItem = ({
  headline,
  supportingText,
  leadingContent,
  trailingContent,
  style,
  contentContainerStyle,
  ...props
}: ListItemProps) => {
  const colors = useMateriaColors();
  const tokens = useMateriaTokens();
  const styles = useMemo(() => createStyles(colors, tokens), [colors, tokens]);

  return (
    <TouchableRipple
      style={[styles.container, style]}
      contentContainerStyle={[styles.content, contentContainerStyle]}
      contentPointerEvents="none"
      {...props}
    >
      {leadingContent ? (
        <View style={styles.leadingContainer}>{leadingContent}</View>
      ) : null}
      <View style={styles.headlineContainer}>
        <MateriaText variant="bodyLarge">{headline}</MateriaText>
        {supportingText ? (
          <MateriaText variant="bodyMedium" style={styles.supportingText}>
            {supportingText}
          </MateriaText>
        ) : null}
      </View>
      {trailingContent ? (
        <View style={styles.trailingContainer}>{trailingContent}</View>
      ) : null}
    </TouchableRipple>
  );
};

const createStyles = (colors: MateriaScheme, tokens: Tokens) =>
  StyleSheet.create({
    container: {
      width: "100%",
    },
    content: {
      minHeight: LIST_ITEM_MIN_HEIGHT,
      flexDirection: "row",
      alignItems: "center",
      paddingHorizontal: tokens.spacing.l,
      paddingVertical: tokens.spacing.sm,
    },
    leadingContainer: {
      marginRight: tokens.spacing.m,
    },
    headlineContainer: {
      flex: 1,
    },
    supportingText: {
      color: colors.onSurfaceVariant,
    },
    trailingContainer: {
      marginLeft: tokens.spacing.m,
    },
  });
