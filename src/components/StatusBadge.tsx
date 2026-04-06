import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { useTheme } from "@/context/ThemeContext";
import { useLanguage } from "@/context/LanguageContext";

interface Props {
  status: string;
  label: string;
}

export default function StatusBadge({ status, label }: Props) {
  const { colors } = useTheme();
  const { isRTL } = useLanguage();
  const textAlign = isRTL ? "right" : "left";
  const colorMap: Record<string, { bg: string; text: string }> = {
    active: { bg: colors.success + "25", text: colors.success },
    paid: { bg: colors.success + "25", text: colors.success },
    completed: { bg: colors.success + "25", text: colors.success },
    handover: { bg: colors.info + "25", text: colors.info },
    due: { bg: colors.warning + "25", text: colors.warning },
    upcoming: { bg: colors.muted, text: colors.mutedForeground },
    overdue: { bg: colors.destructive + "25", text: colors.destructive },
    underConstruction: { bg: colors.muted, text: colors.mutedForeground },
  };
  const c = colorMap[status] || {
    bg: colors.muted,
    text: colors.mutedForeground,
  };

  return (
    <View
      style={[styles.badge, { backgroundColor: c.bg }]}
      testID={`status-badge-${status}`}
    >
      <Text style={[styles.text, { color: c.text, textAlign }]}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: { paddingHorizontal: 10, paddingVertical: 3, borderRadius: 20 },
  text: { fontSize: 10, fontWeight: "600" },
});
