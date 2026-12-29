import { useEffect } from "react";
import { useMateriaColors, useMateriaMode } from "@materiakit/react-native";

export const useWebDocumentTheme = () => {
  const colors = useMateriaColors();
  const { isDark } = useMateriaMode();

  useEffect(() => {
    if (typeof document === "undefined") return;

    const surface = colors.surfaceContainer;
    document.documentElement.style.backgroundColor = surface;
    document.body.style.backgroundColor = surface;
    document.documentElement.style.colorScheme = isDark ? "dark" : "light";

    let meta = document.querySelector<HTMLMetaElement>(
      'meta[name="theme-color"]',
    );
    if (!meta) {
      meta = document.createElement("meta");
      meta.name = "theme-color";
      document.head.appendChild(meta);
    }
    meta.content = surface;
  }, [colors.surfaceContainer, isDark]);
};
