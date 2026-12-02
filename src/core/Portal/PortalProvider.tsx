import React, { useCallback, useMemo, useRef } from "react";
import { PortalContext } from "./PortalContext";
import { DEFAULT_PORTAL_Z_INDEX_STEP } from "./const";
import type {
  PortalHostListener,
  PortalProviderProps,
  PortalType,
} from "./types";

export const PortalProvider = ({
  children,
  zIndexStep = DEFAULT_PORTAL_Z_INDEX_STEP,
}: PortalProviderProps) => {
  const portalsByHost = useRef<Record<string, PortalType[]>>({});
  const listeners = useRef<Record<string, PortalHostListener[]>>({});

  const notifyHost = useCallback((hostName: string) => {
    const hostListeners = listeners.current[hostName];
    if (!hostListeners) return;

    const currentPortals = portalsByHost.current[hostName] ?? [];
    hostListeners.forEach((listener) => listener(currentPortals));
  }, []);

  const addPortal = useCallback(
    (hostName: string, name: string, node: React.ReactNode) => {
      const existing = portalsByHost.current[hostName] ?? [];
      const exists = existing.some((item) => item.name === name);

      portalsByHost.current[hostName] = exists
        ? existing.map((item) => (item.name === name ? { name, node } : item))
        : [...existing, { name, node }];

      notifyHost(hostName);
    },
    [notifyHost],
  );

  const updatePortal = useCallback(
    (hostName: string, name: string, node: React.ReactNode) => {
      const existing = portalsByHost.current[hostName];
      if (!existing) return;

      portalsByHost.current[hostName] = existing.map((item) =>
        item.name === name ? { name, node } : item,
      );

      notifyHost(hostName);
    },
    [notifyHost],
  );

  const removePortal = useCallback(
    (hostName: string, name: string) => {
      const existing = portalsByHost.current[hostName];
      if (!existing) return;

      const next = existing.filter((item) => item.name !== name);
      if (next.length === 0) {
        delete portalsByHost.current[hostName];
      } else {
        portalsByHost.current[hostName] = next;
      }

      notifyHost(hostName);
    },
    [notifyHost],
  );

  const subscribe = useCallback(
    (hostName: string, listener: PortalHostListener) => {
      if (!listeners.current[hostName]) {
        listeners.current[hostName] = [];
      }
      listeners.current[hostName].push(listener);
      listener(portalsByHost.current[hostName] ?? []);

      return () => {
        const hostListeners = listeners.current[hostName];
        if (!hostListeners) return;

        const next = hostListeners.filter((cb) => cb !== listener);
        if (next.length === 0) {
          delete listeners.current[hostName];
        } else {
          listeners.current[hostName] = next;
        }
      };
    },
    [],
  );

  const contextValue = useMemo(
    () => ({
      addPortal,
      updatePortal,
      removePortal,
      subscribe,
      zIndexStep,
    }),
    [addPortal, updatePortal, removePortal, subscribe, zIndexStep],
  );

  return (
    <PortalContext.Provider value={contextValue}>
      {children}
    </PortalContext.Provider>
  );
};
