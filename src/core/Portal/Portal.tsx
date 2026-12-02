import { ReactNode, useContext, useEffect, useId, useRef } from "react";
import { PortalContext } from "./PortalContext";
import { DEFAULT_PORTAL_HOST_NAME } from "./const";
import type { PortalProps } from "./types";

export const Portal = ({
  name,
  hostName = DEFAULT_PORTAL_HOST_NAME,
  children,
}: PortalProps) => {
  const context = useContext(PortalContext);
  const reactId = useId();
  const portalName = name ?? reactId;

  const childrenRef = useRef<ReactNode>(children);
  childrenRef.current = children;

  const isMountedRef = useRef(false);
  const syncedChildrenRef = useRef<ReactNode>(null);

  if (!context) {
    throw new Error("Portal must be used within a PortalProvider");
  }

  useEffect(() => {
    const currentChildren = childrenRef.current;
    context.addPortal(hostName, portalName, currentChildren);
    syncedChildrenRef.current = currentChildren;
    isMountedRef.current = true;

    return () => {
      context.removePortal(hostName, portalName);
      isMountedRef.current = false;
      syncedChildrenRef.current = null;
    };
  }, [context, hostName, portalName]);

  useEffect(() => {
    if (isMountedRef.current && syncedChildrenRef.current !== children) {
      syncedChildrenRef.current = children;
      context.updatePortal(hostName, portalName, children);
    }
  }, [children, context, hostName, portalName]);

  return null;
};
