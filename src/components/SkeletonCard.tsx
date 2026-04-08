import React from "react";
import { View, StyleSheet } from "@/lib/react-native";
import { useTheme } from "@/context/ThemeContext";
import { useLanguage } from "@/context/LanguageContext";

export default function SkeletonCard() {
  const { colors } = useTheme();
  const { isRTL } = useLanguage();
  return (
    <View
      style={[
        styles.card,
        {
          backgroundColor: colors.muted,
          alignItems: isRTL ? "flex-end" : "flex-start",
        },
      ]}
    >
      <View
        style={[
          styles.line,
          { width: "75%", backgroundColor: colors.mutedForeground + "15" },
        ]}
      />
      <View
        style={[
          styles.line,
          { width: "50%", backgroundColor: colors.mutedForeground + "15" },
        ]}
      />
      <View
        style={[
          styles.line,
          { width: "65%", backgroundColor: colors.mutedForeground + "15" },
        ]}
      />
    </View>
  );
}

export function SkeletonList({ count = 4 }: { count?: number }) {
  return (
    <View style={{ padding: 16, gap: 12 }}>
      {Array.from({ length: count }).map((_, i) => (
        <SkeletonCard key={i} />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  card: { borderRadius: 16, padding: 16, gap: 12, height: 96 },
  line: { height: 14, borderRadius: 7 },
});

