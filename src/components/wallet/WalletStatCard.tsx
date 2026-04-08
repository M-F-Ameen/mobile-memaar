import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import type { ThemeColors } from "@/constants/theme";
import { getLayoutDefaults } from "@/utils/layoutDefaults";

export type WalletStat = {
  key: string;
  label: string;
  value: number;
  icon: keyof typeof Ionicons.glyphMap;
  tone: string;
  surface: string;
};

type WalletStatCardProps = {
  stat: WalletStat;
  colors: ThemeColors;
  isArabic: boolean;
};

export default function WalletStatCard({
  stat,
  colors,
  isArabic,
}: WalletStatCardProps) {
  const { rowDirection, textAlign, writingDirection } = getLayoutDefaults(isArabic);

  return (
    <View
      style={[
        styles.card,
        {
          backgroundColor: colors.card,
          borderColor: colors.border,
        },
      ]}
    >
      <View style={[styles.header, { flexDirection: rowDirection }]}>
        <View
          style={[
            styles.iconShell,
            { backgroundColor: stat.surface, borderColor: stat.tone + "35" },
          ]}
        >
          <Ionicons name={stat.icon} size={20} color={stat.tone} />
        </View>
        <Text
          style={[
            styles.value,
            { color: colors.foreground, textAlign, writingDirection },
          ]}
        >
          {stat.value.toLocaleString()}
        </Text>
      </View>
      <Text
        style={[
          styles.label,
          {
            color: colors.mutedForeground,
            textAlign,
            writingDirection,
          },
        ]}
      >
        {stat.label}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    width: "47.5%",
    minHeight: 132,
    borderRadius: 22,
    padding: 18,
    borderWidth: 1,
    overflow: "hidden",
  },
  header: {
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 18,
    gap: 10,
  },
  iconShell: {
    width: 42,
    height: 42,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
  },
  value: {
    fontSize: 24,
    fontWeight: "800",
  },
  label: {
    fontSize: 13,
    lineHeight: 18,
    fontWeight: "500",
  },
});



