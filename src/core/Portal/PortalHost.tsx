import React, { useContext, useEffect, useState } from "react";
import { View, StyleSheet } from "react-native";
import { PortalContext } from "./PortalContext";
import { DEFAULT_PORTAL_HOST_NAME } from "./const";
import type { PortalHostProps, PortalType } from "./types";

export const PortalHost = ({
  name = DEFAULT_PORTAL_HOST_NAME,
}: PortalHostProps) => {
  const context = useContext(PortalContext);
  const [portals, setPortals] = useState<PortalType[]>([]);

  if (!context) {
    throw new Error("PortalHost must be wrapped in a PortalProvider");
  }

  useEffect(() => {
    return context.subscribe(name, (nextPortals) => {
      setPortals((prev) =>
        prev.length === 0 && nextPortals.length === 0 ? prev : nextPortals,
      );
    });
  }, [context, name]);

  if (portals.length === 0) {
    return null;
  }

  return (
    <View style={StyleSheet.absoluteFill} pointerEvents="box-none">
      {portals.map((portal, index) => (
        <View
          key={portal.name}
          pointerEvents="box-none"
          style={[
            StyleSheet.absoluteFill,
            {
              zIndex: index * context.zIndexStep,
            },
          ]}
        >
          {portal.node}
        </View>
      ))}
    </View>
  );
};
