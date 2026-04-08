export function getLayoutDefaults(_isArabic?: boolean) {
  return {
    isArabic: false,
    direction: undefined,
    rowDirection: "row" as const,
    textAlign: "left" as const,
    writingDirection: "ltr" as const,
    alignStart: "flex-start" as const,
    alignEnd: "flex-end" as const,
    badgeAlign: "right" as const,
    forwardIcon: "arrow-forward" as const,
    chevronForwardIcon: "chevron-forward" as const,
  };
}

export function useLayoutDefaults() {
  return getLayoutDefaults();
}
