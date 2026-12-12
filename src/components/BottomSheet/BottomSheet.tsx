import React, { useCallback, useState } from "react";
import { BottomSheetProps } from "./types";
import { BottomSheetCore } from "./BottomSheetCore";

export const BottomSheet = ({
  visible = true,
  ...props
}: BottomSheetProps) => {
  const [mounted, setMounted] = useState(visible);
  const [animateOnMount, setAnimateOnMount] = useState(!visible);
  if (visible && !mounted) {
    setMounted(true);
  }

  const handleHidden = useCallback(() => {
    setMounted(false);
    setAnimateOnMount(true);
  }, []);

  if (!mounted) return null;

  return (
    <BottomSheetCore
      {...props}
      visible={visible}
      animateOnMount={animateOnMount}
      onHidden={handleHidden}
    />
  );
};
