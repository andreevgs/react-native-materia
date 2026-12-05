import React, { useCallback, useState } from "react";
import { BottomSheetProps } from "./types";
import { BottomSheetCore } from "./BottomSheetCore";

export const BottomSheet = ({
  visible = true,
  ...props
}: BottomSheetProps) => {
  const [mounted, setMounted] = useState(visible);
  if (visible && !mounted) {
    setMounted(true);
  }

  const handleHidden = useCallback(() => {
    setMounted(false);
  }, []);

  if (!mounted) return null;

  return (
    <BottomSheetCore {...props} visible={visible} onHidden={handleHidden} />
  );
};
