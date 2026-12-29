import { StyleSheet } from "react-native";
import {
  TouchableRipple,
  MateriaText,
  AppBar,
  IconButton,
  useMateriaTokens,
  useMateriaColors,
} from "@materiakit/react-native";
import { useRouter } from "expo-router";
import { ScreenWrapper } from "../components/ScreenWrapper";
import { ComponentDemo } from "../components/ComponentDemo";
import { useMemo } from "react";
import { MateriaScheme, Tokens } from "@materiakit/react-native/types";

const TouchableRippleDemo = () => {
  const router = useRouter();
  const tokens = useMateriaTokens();
  const colors = useMateriaColors();

  const styles = useMemo(() => createStyles(tokens, colors), [tokens, colors]);
  const textColor = colors.onSecondaryContainer;

  return (
    <ScreenWrapper>
      <AppBar
        headline="Touchable Ripple"
        leading={<IconButton icon="arrow-back-rounded" onPress={() => router.back()} />}
      />
      <ComponentDemo>
        <TouchableRipple onPress={() => { }} style={styles.rippleBox}>
          <MateriaText variant="bodyLarge" style={{ color: textColor }}>
            Press me!
          </MateriaText>
        </TouchableRipple>
      </ComponentDemo>
    </ScreenWrapper>
  );
};

const createStyles = (tokens: Tokens, colors: MateriaScheme) =>
  StyleSheet.create({
    rippleBox: {
      padding: tokens.spacing.xxxl,
      borderRadius: tokens.shape.large,
      backgroundColor: colors.secondaryContainer,
    },
  });

export default TouchableRippleDemo;

