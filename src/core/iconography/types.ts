import { ComponentType, ReactNode } from "react";
import { MateriaIconProps } from "../../icons/types";

/** React component type capable of rendering a Materia icon. */
export type MateriaIcon = ComponentType<MateriaIconProps>;

/** Extensible global registry mapping icon names to components (supports module augmentation for custom icons). */
export interface MateriaIconography {
  /** Rounded left-pointing back arrow icon. */
  "arrow-back-rounded": MateriaIcon;
  /** Rounded right-pointing forward arrow icon. */
  "arrow-forward-rounded": MateriaIcon;
  /** Rounded close (X) icon. */
  "close-rounded": MateriaIcon;
  /** Rounded hamburger menu icon. */
  "menu-rounded": MateriaIcon;
  /** Rounded checkmark icon. */
  "check-rounded": MateriaIcon;
  /** Rounded plus (+) icon. */
  "add-rounded": MateriaIcon;
  /** Rounded right-pointing chevron icon. */
  "chevron-right-rounded": MateriaIcon;
  /** Filled rounded info icon. */
  "info-rounded": MateriaIcon;
  /** Outlined rounded info icon. */
  "info-outline-rounded": MateriaIcon;
  /** Outlined rounded home icon. */
  "home-outline-rounded": MateriaIcon;
  /** Filled rounded home icon. */
  "home-rounded": MateriaIcon;
  /** Outlined rounded settings gear icon. */
  "settings-outline-rounded": MateriaIcon;
  /** Filled rounded settings gear icon. */
  "settings-rounded": MateriaIcon;
  /** Filled rounded error alert icon. */
  "error-rounded": MateriaIcon;
  /** Filled rounded delete trash icon. */
  "delete-rounded": MateriaIcon;
  /** Rounded light mode sun icon. */
  "light-mode-rounded": MateriaIcon;
  /** Rounded dark mode moon icon. */
  "dark-mode-rounded": MateriaIcon;
  /** Outlined rounded copy-to-clipboard icon. */
  "content-copy-outline-rounded": MateriaIcon;
}

/** Union of all registered icon names available in `MateriaIconography` (built-in and augmented). */
export type MateriaIconName = keyof MateriaIconography;

/** Icon source accepted by components: registered icon name, icon component, or render function. */
export type IconSource =
  | MateriaIconName
  | MateriaIcon
  | ((props: MateriaIconProps) => ReactNode);
