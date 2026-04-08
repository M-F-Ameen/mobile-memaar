import { Platform } from "react-native";
import { useLanguage } from "@/context/LanguageContext";

type LayoutDirection = "ltr" | "rtl";
type RowDirection = "row" | "row-reverse";
type AlignDirection = "flex-start" | "flex-end";
type TextAlign = "left" | "right";
type BadgeAlign = "left" | "right";
type ForwardIcon = "arrow-forward" | "arrow-back";
type ChevronForwardIcon = "chevron-forward" | "chevron-back";

type LayoutDefaults = {
  isArabic: boolean;
  direction: LayoutDirection | undefined;
  rowDirection: RowDirection;
  textAlign: TextAlign;
  writingDirection: LayoutDirection;
  alignStart: AlignDirection;
  alignEnd: AlignDirection;
  badgeAlign: BadgeAlign;
  forwardIcon: ForwardIcon;
  chevronForwardIcon: ChevronForwardIcon;
};

export function getLayoutDefaults(isArabic = false): LayoutDefaults {
  const writingDirection: LayoutDirection = isArabic ? "rtl" : "ltr";

  return {
    isArabic,
    direction: Platform.OS === "web" ? writingDirection : undefined,
    rowDirection: isArabic ? "row-reverse" : "row",
    textAlign: isArabic ? "right" : "left",
    writingDirection,
    alignStart: isArabic ? "flex-end" : "flex-start",
    alignEnd: isArabic ? "flex-start" : "flex-end",
    badgeAlign: isArabic ? "left" : "right",
    forwardIcon: isArabic ? "arrow-back" : "arrow-forward",
    chevronForwardIcon: isArabic ? "chevron-back" : "chevron-forward",
  };
}

export function useLayoutDefaults() {
  const { isArabic } = useLanguage();
  return getLayoutDefaults(isArabic);
}
