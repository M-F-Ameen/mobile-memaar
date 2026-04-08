import React, { createContext, useContext, useMemo } from "react";
import type { StyleProp, TextStyle } from "react-native";
import { useLanguage } from "@/context/LanguageContext";

type DirectionContextValue = {
  isRTL: boolean;
  textStyle: StyleProp<TextStyle>;
};

const DirectionContext = createContext<DirectionContextValue | undefined>(
  undefined,
);

export function DirectionProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const { isRTL } = useLanguage();

  const value = useMemo<DirectionContextValue>(
    () => ({
      isRTL,
      textStyle: {
        textAlign: isRTL ? "right" : "left",
        writingDirection: isRTL ? "rtl" : "ltr",
      },
    }),
    [isRTL],
  );

  return (
    <DirectionContext.Provider value={value}>
      {children}
    </DirectionContext.Provider>
  );
}

export function useDirectionDefaults() {
  return useContext(DirectionContext);
}
