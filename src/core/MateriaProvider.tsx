import { createContext, type ReactNode, useContext, useMemo } from "react";
import { StyleSheet, useColorScheme } from "react-native";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { MateriaIconography } from "./iconography/types";
import { defaultMateriaIconography } from "./iconography/const";
import {
  MateriaScheme,
  MateriaTheme,
  Tokens,
  MateriaThemeMode,
  MateriaContrastLevel,
} from "./theme/types";
import { MateriaTypography } from "./typography/types";
import * as materiaTokens from "./theme/tokens";
import { defaultMateriaTheme } from "./theme/const";
import { defaultMateriaTypography } from "./typography/const";

interface MateriaContextType {
  theme: MateriaTheme;
  tokens: Tokens;
  colors: MateriaScheme;
  icons: MateriaIconography;
  mode: MateriaThemeMode;
  isDark: boolean;
  contrastLevel: MateriaContrastLevel;
  typography: MateriaTypography;
}

const MateriaContext = createContext<MateriaContextType | null>(null);

export interface MateriaProviderProps {
  children: ReactNode;
  theme?: MateriaTheme;
  typography?: MateriaTypography;
  mode?: MateriaThemeMode;
  contrastLevel?: MateriaContrastLevel;
  icons?: Partial<MateriaIconography>;
}

export const MateriaProvider = ({
  children,
  theme = defaultMateriaTheme,
  typography = defaultMateriaTypography,
  mode = "system",
  contrastLevel = "standard",
  icons,
}: MateriaProviderProps) => {
  const systemScheme = useColorScheme();

  const isDark = useMemo(() => {
    if (mode === "system") {
      return systemScheme === "dark";
    }
    return mode === "dark";
  }, [mode, systemScheme]);

  const activeScheme: MateriaScheme = useMemo(() => {
    const base = isDark ? "dark" : "light";

    if (contrastLevel === "standard") {
      return theme.schemes[base];
    }

    const key =
      `${base}-${contrastLevel}-contrast` as keyof typeof theme.schemes;
    return theme.schemes[key] || theme.schemes[base];
  }, [theme, isDark, contrastLevel]);

  const mergedIcons: MateriaIconography = useMemo(
    () => ({
      ...defaultMateriaIconography,
      ...icons,
    }),
    [icons],
  );

  const contextValue: MateriaContextType = useMemo(
    () => ({
      theme,
      tokens: materiaTokens,
      typography,
      colors: activeScheme,
      icons: mergedIcons,
      mode,
      isDark,
      contrastLevel,
    }),
    [theme, activeScheme, mergedIcons, mode, isDark, contrastLevel, typography],
  );

  return (
    <MateriaContext.Provider value={contextValue}>
      <GestureHandlerRootView style={styles.root}>
        {children}
      </GestureHandlerRootView>
    </MateriaContext.Provider>
  );
};

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
});

export const useMateriaTheme = () => {
  const context = useContext(MateriaContext);
  if (!context)
    throw new Error("useMateriaTheme must be used within MateriaProvider");
  return context.theme;
};

export const useMateriaColors = () => {
  const context = useContext(MateriaContext);
  if (!context)
    throw new Error("useMateriaColors must be used within MateriaProvider");
  return context.colors;
};

export const useMateriaTokens = () => {
  const context = useContext(MateriaContext);
  if (!context)
    throw new Error("useMateriaTokens must be used within MateriaProvider");
  return context.tokens;
};

export const useMateriaTypography = () => {
  const context = useContext(MateriaContext);
  if (!context)
    throw new Error("useMateriaTypography must be used within MateriaProvider");
  return context.typography;
};

export const useMateriaMode = () => {
  const context = useContext(MateriaContext);
  if (!context)
    throw new Error("useMateriaMode must be used within MateriaProvider");
  return useMemo(
    () => ({ isDark: context.isDark, mode: context.mode }),
    [context.isDark, context.mode],
  );
};

export const useMateriaContrastLevel = () => {
  const context = useContext(MateriaContext);
  if (!context)
    throw new Error(
      "useMateriaContrastLevel must be used within MateriaProvider",
    );
  return context.contrastLevel;
};

export const useMateriaIconography = () => {
  const context = useContext(MateriaContext);
  if (!context)
    throw new Error(
      "useMateriaIconography must be used within MateriaProvider",
    );
  return context.icons;
};
