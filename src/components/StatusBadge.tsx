import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { useTheme } from "@/context/ThemeContext";
import { useLanguage } from "@/context/LanguageContext";
import { platformTextTight } from "@/utils/platformStyles";

interface Props {
  status: string;
  label: string;
}

export default function StatusBadge({ status, label }: Props) {
  const { colors } = useTheme();
  const { isRTL } = useLanguage();
  const textAlign = isRTL ? "right" : "left";
  const colorMap: Record<string, { bg: string; border: string; text: string }> = {
    active: {
      bg: colors.success + "1f",
      border: colors.success + "4a",
      text: colors.success,
    },
    paid: {
      bg: colors.success + "1f",
      border: colors.success + "4a",
      text: colors.success,
    },
    completed: {
      bg: colors.success + "1f",
      border: colors.success + "4a",
      text: colors.success,
    },
    handover: {
      bg: colors.info + "1f",
      border: colors.info + "4a",
      text: colors.info,
    },
    due: {
      bg: colors.warning + "1f",
      border: colors.warning + "4a",
      text: colors.warning,
    },
    upcoming: {
      bg: colors.muted,
      border: colors.border,
      text: colors.mutedForeground,
    },
    overdue: {
      bg: colors.destructive + "1f",
      border: colors.destructive + "4a",
      text: colors.destructive,
    },
    underconstruction: {
      bg: colors.muted,
      border: colors.border,
      text: colors.mutedForeground,
    },
  };

  const normalizedStatus = status.trim().toLowerCase();
  const c = colorMap[normalizedStatus] || {
    bg: colors.muted,
    border: colors.border,
    text: colors.mutedForeground,
  };

  return (
    <View
      style={[
        styles.badge,
        {
          backgroundColor: c.bg,
          borderColor: c.border,
          flexDirection: isRTL ? "row-reverse" : "row",
        },
      ]}
      testID={`status-badge-${normalizedStatus}`}
    >
      <View style={[styles.dot, { backgroundColor: c.text }]} />
      <Text
        style={[styles.text, { color: c.text, textAlign, writingDirection: isRTL ? "rtl" : "ltr" }]}
        numberOfLines={1}
      >
        {label}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    alignItems: "center",
    gap: 6,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 999,
    borderWidth: 1,
    alignSelf: "flex-start",
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  text: {
    fontSize: 11,
    fontWeight: "600",
    ...platformTextTight,
  },
});
