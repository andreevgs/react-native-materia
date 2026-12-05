import type { ReactNode } from "react";

/** Representation of an individual portal item. */
export interface PortalType {
  /** Unique name identifier of the portal. */
  name: string;
  /** React node content rendered inside the portal host. */
  node: ReactNode;
}

/** Listener callback invoked with the active portals for a specific host. */
export type PortalHostListener = (portals: PortalType[]) => void;

/** Context state and methods for managing portal mounts and host subscriptions. */
export interface PortalContextType {
  /** Mounts or replaces a portal node in a specific host. */
  addPortal: (hostName: string, name: string, node: ReactNode) => void;
  /** Updates an existing portal node's content. */
  updatePortal: (hostName: string, name: string, node: ReactNode) => void;
  /** Removes a portal node from a specific host. */
  removePortal: (hostName: string, name: string) => void;
  /** Subscribes to portal list updates for a specific host and syncs existing portals. */
  subscribe: (hostName: string, listener: PortalHostListener) => () => void;
  /** Increment step value used to compute dynamic zIndex stacking across host layers. */
  zIndexStep: number;
}

/** Props for the PortalProvider component. */
export interface PortalProviderProps {
  /** Child component tree provided with portal management context. */
  children: ReactNode;
  /** Increment step used to calculate zIndex stacking across layers. Defaults to `100`. */
  zIndexStep?: number;
}

/** Props for the PortalHost component. */
export interface PortalHostProps {
  /** Optional unique name for the portal host. Defaults to `"root"`. */
  name?: string;
}

/** Props for the Portal component. */
export interface PortalProps {
  /** Unique name identifier of the portal. Generated automatically via `useId` when omitted. */
  name?: string;
  /** Name of the target portal host. Defaults to `"root"`. */
  hostName?: string;
  /** Content rendered inside the target portal host. */
  children: ReactNode;
}
