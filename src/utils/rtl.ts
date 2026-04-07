import { useMemo } from "react";
import { useLanguage } from "@/context/LanguageContext";

export function getRTLProps(isRTL: boolean) {
  return {
    isRTL,
    direction: isRTL ? "rtl" : "ltr",
    rowDirection: isRTL ? "row-reverse" : "row",
    textAlign: isRTL ? "right" : "left",
    writingDirection: isRTL ? "rtl" : "ltr",
    alignStart: isRTL ? "flex-end" : "flex-start",
    alignEnd: isRTL ? "flex-start" : "flex-end",
    badgeAlign: isRTL ? "left" : "right",
    backIcon: isRTL ? "arrow-forward" : "arrow-back",
    forwardIcon: isRTL ? "arrow-back" : "arrow-forward",
    chevronForwardIcon: isRTL ? "chevron-back" : "chevron-forward",
    stackAnimation: isRTL ? "slide_from_left" : "slide_from_right",
  } as const;
}

export function useRTL() {
  const { isRTL } = useLanguage();
  return useMemo(() => getRTLProps(isRTL), [isRTL]);
}
