import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import type { ThemeColors } from "@/constants/theme";
import { getLayoutDefaults } from "@/utils/layoutDefaults";

type WalletInsightRowProps = {
  label: string;
  value: string;
  icon: keyof typeof Ionicons.glyphMap;
  valueColor: string;
  colors: ThemeColors;
  isArabic: boolean;
};

export default function WalletInsightRow({
  label,
  value,
  icon,
  valueColor,
  colors,
  isArabic,
}: WalletInsightRowProps) {
  const { rowDirection, textAlign, alignStart } = getLayoutDefaults(isArabic);

  return (
    <View
      style={[
        styles.row,
        {
          flexDirection: rowDirection,
          borderColor: colors.border,
          backgroundColor: colors.card,
        },
      ]}
    >
      <View style={[styles.iconShell, { backgroundColor: colors.muted }]}>
        <Ionicons name={icon} size={18} color={valueColor} />
      </View>
      <View style={[styles.copy, { alignItems: alignStart }]}>
        <Text
          style={[
            styles.label,
            {
              color: colors.mutedForeground,
              textAlign,
              writingDirection: isArabic ? "rtl" : "ltr",
            },
          ]}
        >
          {label}
        </Text>
        <Text
          style={[
            styles.value,
            {
              color: valueColor,
              textAlign,
              writingDirection: "ltr",
            },
          ]}
        >
          {value}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    alignItems: "center",
    gap: 12,
    padding: 14,
    borderRadius: 18,
    borderWidth: 1,
  },
  iconShell: {
    width: 40,
    height: 40,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
  },
  copy: {
    flex: 1,
    gap: 4,
  },
  label: {
    fontSize: 12,
    fontWeight: "500",
  },
  value: {
    fontSize: 16,
    fontWeight: "700",
  },
});




