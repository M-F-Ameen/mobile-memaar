import { useMemo } from "react";
import { Platform } from "react-native";
import { useLanguage } from "@/context/LanguageContext";

export function getRTLProps(isRTL: boolean) {
  const navigationDirection = isRTL ? "rtl" : "ltr";

  return {
    isRTL,
    direction: Platform.OS === "web" ? navigationDirection : undefined,
    navigationDirection,
    rowDirection: isRTL ? "row-reverse" : "row",
    textAlign: isRTL ? "right" : "left",
    writingDirection: navigationDirection,
    alignStart: isRTL ? "flex-end" : "flex-start",
    alignEnd: isRTL ? "flex-start" : "flex-end",
    badgeAlign: isRTL ? "left" : "right",
    backIcon: "arrow-back",
    forwardIcon: isRTL ? "arrow-back" : "arrow-forward",
    chevronForwardIcon: isRTL ? "chevron-back" : "chevron-forward",
    stackAnimation: isRTL ? "slide_from_left" : "slide_from_right",
  } as const;
}

export function useRTL() {
  const { isRTL } = useLanguage();
  return useMemo(() => getRTLProps(isRTL), [isRTL]);
}
