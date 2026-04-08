export function getRTLProps(_isRTL: boolean) {
  return {
    isRTL: false,
    direction: "ltr",
    navigationDirection: "ltr",
    rowDirection: "row",
    textAlign: "left",
    writingDirection: "ltr",
    alignStart: "flex-start",
    alignEnd: "flex-end",
    badgeAlign: "right",
    backIcon: "arrow-back",
    forwardIcon: "arrow-forward",
    chevronForwardIcon: "chevron-forward",
    stackAnimation: "slide_from_right",
  } as const;
}

export function useRTL() {
  return getRTLProps(false);
}
