import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import type { ThemeColors } from "@/constants/theme";
import { getLayoutDefaults } from "@/utils/layoutDefaults";

type WalletHeroCardProps = {
  title: string;
  tier: string;
  badgeLabel: string;
  points: string;
  valueLabel: string;
  pendingLabel: string;
  colors: ThemeColors;
  isArabic: boolean;
};

export default function WalletHeroCard({
  title,
  tier,
  badgeLabel,
  points,
  valueLabel,
  pendingLabel,
  colors,
  isArabic,
}: WalletHeroCardProps) {
  const { rowDirection, textAlign, writingDirection } = getLayoutDefaults(isArabic);

  return (
    <View
      style={[
        styles.card,
        {
          backgroundColor: colors.primary,
          borderColor: colors.primaryForeground + "18",
        },
      ]}
      testID="points-balance"
    >
      <View
        pointerEvents="none"
        style={[
          styles.highlight,
          { backgroundColor: colors.primaryForeground + "12" },
        ]}
      />
      <View
        pointerEvents="none"
        style={[styles.glow, { backgroundColor: colors.primaryForeground + "10" }]}
      />
      <View style={[styles.topRow, { flexDirection: rowDirection }]}>
        <View style={styles.titleWrap}>
          <Text
            style={[
              styles.eyebrow,
              {
                color: colors.primaryForeground + "b8",
                textAlign,
                writingDirection,
              },
            ]}
          >
            {title}
          </Text>
          <Text
            style={[
              styles.tier,
              {
                color: colors.primaryForeground,
                textAlign,
                writingDirection,
              },
            ]}
          >
            {tier}
          </Text>
        </View>
        <View
          style={[
            styles.badge,
            { backgroundColor: colors.primaryForeground + "16" },
          ]}
        >
          <Ionicons
            name="wallet-outline"
            size={18}
            color={colors.primaryForeground}
          />
          <Text
            style={[
              styles.badgeText,
              { color: colors.primaryForeground, textAlign, writingDirection },
            ]}
          >
            {badgeLabel}
          </Text>
        </View>
      </View>

      <Text
        style={[
          styles.points,
          {
            color: colors.primaryForeground,
            textAlign,
            writingDirection,
          },
        ]}
      >
        {points}
      </Text>

      <Text
        style={[
          styles.subvalue,
          {
            color: colors.primaryForeground + "cc",
            textAlign,
            writingDirection,
          },
        ]}
      >
        {valueLabel}
      </Text>

      <View
        style={[
          styles.footerRow,
          {
            flexDirection: rowDirection,
            alignSelf: "flex-start",
          },
        ]}
      >
        <View
          style={[
            styles.footerChip,
            { backgroundColor: colors.primaryForeground + "14" },
          ]}
        >
          <Ionicons name="time-outline" size={14} color={colors.primaryForeground} />
          <Text
            style={[
              styles.footerChipText,
              { color: colors.primaryForeground, textAlign, writingDirection },
            ]}
          >
            {pendingLabel}
          </Text>
        </View>
        <View
          style={[
            styles.footerChip,
            { backgroundColor: colors.primaryForeground + "14" },
          ]}
        >
          <Ionicons name="cash-outline" size={14} color={colors.primaryForeground} />
          <Text
            style={[
              styles.footerChipText,
              { color: colors.primaryForeground, textAlign, writingDirection },
            ]}
          >
            {valueLabel}
          </Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 28,
    padding: 22,
    overflow: "hidden",
    borderWidth: 1,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 18 },
    shadowOpacity: 0.18,
    shadowRadius: 24,
    elevation: 9,
  },
  highlight: {
    position: "absolute",
    top: 0,
    left: 16,
    right: 16,
    height: 12,
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
  },
  glow: {
    position: "absolute",
    top: -44,
    right: -12,
    width: 180,
    height: 140,
    borderRadius: 999,
    transform: [{ rotate: "-16deg" }],
  },
  topRow: {
    justifyContent: "space-between",
    alignItems: "flex-start",
    gap: 12,
  },
  titleWrap: {
    flexShrink: 1,
    gap: 6,
  },
  eyebrow: {
    fontSize: 13,
    fontWeight: "600",
    letterSpacing: 0.3,
  },
  tier: {
    fontSize: 13,
    fontWeight: "700",
    letterSpacing: 1.2,
  },
  badge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 18,
  },
  badgeText: {
    fontSize: 12,
    fontWeight: "700",
  },
  points: {
    marginTop: 20,
    fontSize: 42,
    fontWeight: "800",
    letterSpacing: 0.4,
  },
  subvalue: {
    marginTop: 8,
    fontSize: 15,
    fontWeight: "500",
  },
  footerRow: {
    marginTop: 18,
    gap: 10,
    flexWrap: "wrap",
  },
  footerChip: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    paddingHorizontal: 12,
    paddingVertical: 9,
    borderRadius: 18,
  },
  footerChipText: {
    fontSize: 12,
    fontWeight: "700",
  },
});




