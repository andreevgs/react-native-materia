import React, { useMemo } from "react";
import Head from "expo-router/head";
import { StyleSheet } from "react-native";
import {
  TouchableRipple,
  MateriaText,
  Icon,
  useMateriaColors,
  useMateriaTokens,
} from "@materiakit/react-native";
import type { Tokens } from "@materiakit/react-native/types";
import { PageContent } from "@/components/Page/PageContent";
import { MarkdownRenderer } from "@/components/MarkdownRenderer";
import { Figure } from "@/components/Figure";
import { RowWrap } from "@/components/RowWrap";
import touchableRippleContent from "@/content/touchable-ripple.md";

const CIRCLE_SIZE = 48;

const TouchableRipplePage = () => {
  const colors = useMateriaColors();
  const tokens = useMateriaTokens();
  const styles = useMemo(() => createStyles(tokens), [tokens]);

  return (
    <PageContent>
      <Head>
        <title>React Native Materia - TouchableRipple</title>
      </Head>
      <MarkdownRenderer
        content={touchableRippleContent}
        slots={{
          DEMO_MAIN: (
            <Figure>
              <TouchableRipple
                style={[
                  styles.card,
                  {
                    backgroundColor: colors.surfaceContainer,
                  },
                ]}
                onPress={() => {}}
              >
                <MateriaText variant="titleMedium">
                  Interactive Surface
                </MateriaText>
              </TouchableRipple>
            </Figure>
          ),
          DEMO_BOUNDED: (
            <Figure>
              <TouchableRipple
                style={[
                  styles.card,
                  {
                    backgroundColor: colors.surfaceContainerLow,
                  },
                ]}
                onPress={() => {}}
              >
                <MateriaText variant="titleMedium">Bounded Surface</MateriaText>
                <MateriaText
                  variant="bodySmall"
                  style={{ color: colors.onSurfaceVariant }}
                >
                  Ripple wave is constrained within rounded corners
                </MateriaText>
              </TouchableRipple>
            </Figure>
          ),
          DEMO_BORDERLESS: (
            <Figure>
              <RowWrap style={{ alignItems: "center" }}>
                <TouchableRipple
                  borderless
                  style={styles.circle}
                  onPress={() => {}}
                >
                  <Icon
                    source="settings-outline-rounded"
                    size={tokens.iconSize["24dp"]}
                  />
                </TouchableRipple>
                <TouchableRipple
                  borderless
                  style={styles.circle}
                  onPress={() => {}}
                >
                  <Icon
                    source="info-outline-rounded"
                    size={tokens.iconSize["24dp"]}
                  />
                </TouchableRipple>
                <TouchableRipple
                  borderless
                  style={styles.circle}
                  onPress={() => {}}
                >
                  <Icon
                    source="delete-rounded"
                    size={tokens.iconSize["24dp"]}
                  />
                </TouchableRipple>
              </RowWrap>
            </Figure>
          ),
          DEMO_COLORS: (
            <Figure>
              <RowWrap>
                <TouchableRipple
                  rippleColor={colors.primary}
                  style={[
                    styles.smallCard,
                    {
                      backgroundColor: colors.primaryContainer,
                    },
                  ]}
                  onPress={() => {}}
                >
                  <MateriaText
                    variant="labelLarge"
                    style={{ color: colors.onPrimaryContainer }}
                  >
                    Primary Color
                  </MateriaText>
                </TouchableRipple>
                <TouchableRipple
                  rippleColor={colors.error}
                  style={[
                    styles.smallCard,
                    {
                      backgroundColor: colors.errorContainer,
                    },
                  ]}
                  onPress={() => {}}
                >
                  <MateriaText
                    variant="labelLarge"
                    style={{ color: colors.onErrorContainer }}
                  >
                    Error Color
                  </MateriaText>
                </TouchableRipple>
              </RowWrap>
            </Figure>
          ),
          DEMO_STATES: (
            <Figure>
              <TouchableRipple
                disabled
                style={[
                  styles.card,
                  {
                    backgroundColor: colors.surfaceContainerLowest,
                  },
                ]}
                onPress={() => {}}
              >
                <MateriaText
                  variant="titleMedium"
                  style={{ color: colors.onSurfaceVariant }}
                >
                  Disabled Surface
                </MateriaText>
                <MateriaText
                  variant="bodySmall"
                  style={{ color: colors.onSurfaceVariant }}
                >
                  No hover or ripple feedback
                </MateriaText>
              </TouchableRipple>
            </Figure>
          ),
        }}
      />
    </PageContent>
  );
};

const createStyles = (tokens: Tokens) =>
  StyleSheet.create({
    card: {
      width: "100%",
      maxWidth: 360,
      padding: tokens.spacing.l,
      borderRadius: tokens.shape.large,
      gap: tokens.spacing.xs,
    },
    smallCard: {
      paddingHorizontal: tokens.spacing.l,
      paddingVertical: tokens.spacing.m,
      borderRadius: tokens.shape.medium,
    },
    circle: {
      width: CIRCLE_SIZE,
      height: CIRCLE_SIZE,
      borderRadius: tokens.shape.full,
      alignItems: "center",
      justifyContent: "center",
    },
  });

export default TouchableRipplePage;
