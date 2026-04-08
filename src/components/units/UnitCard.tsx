import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import type { ThemeColors } from "@/constants/theme";
import StatusBadge from "@/components/StatusBadge";
import { getUnitStatusLabel, getUnitTypeLabel } from "@/utils/labels";
import { getLayoutDefaults } from "@/utils/layoutDefaults";
import type { Unit } from "@/types";

type UnitCardProps = {
  unit: Unit;
  colors: ThemeColors;
  isArabic: boolean;
  t: (key: string) => string;
  onPress: () => void;
};

export default function UnitCard({
  unit,
  colors,
  isArabic,
  t,
  onPress,
}: UnitCardProps) {
  const { rowDirection, textAlign, writingDirection } = getLayoutDefaults(isArabic);
  const projectName = isArabic ? unit.projectAr : unit.project;

  return (
    <TouchableOpacity
      testID={`unit-item-${unit.id}`}
      onPress={onPress}
      style={[
        styles.card,
        {
          backgroundColor: colors.card,
          borderColor: colors.border,
        },
      ]}
    >
      <View style={[styles.headerRow, { flexDirection: rowDirection }]}>
        <View style={[styles.headerStart, { flexDirection: rowDirection }]}>
          <View
            style={[
              styles.iconShell,
              { backgroundColor: colors.primary + "14" },
            ]}
          >
            <Ionicons
              name="business-outline"
              size={22}
              color={colors.primary}
            />
          </View>
          <View style={styles.titleWrap}>
            <Text
              style={[
                styles.unitCode,
                {
                  color: colors.foreground,
                  textAlign,
                  writingDirection,
                },
              ]}
            >
              {unit.code}
            </Text>
            <Text
              style={[
                styles.projectName,
                {
                  color: colors.mutedForeground,
                  textAlign,
                  writingDirection,
                },
              ]}
            >
              {projectName}
            </Text>
          </View>
        </View>

        <StatusBadge
          status={unit.status}
          label={getUnitStatusLabel(unit.status, t)}
        />
      </View>

      <View style={[styles.metaGrid, { flexDirection: rowDirection }]}>
        <View
          style={[
            styles.metaPill,
            { backgroundColor: colors.muted, flexDirection: rowDirection },
          ]}
        >
          <Ionicons name="home-outline" size={14} color={colors.primary} />
          <Text
            style={[
              styles.metaText,
              { color: colors.foreground, textAlign, writingDirection },
            ]}
          >
            {getUnitTypeLabel(unit.type, t)}
          </Text>
        </View>
        <View
          style={[
            styles.metaPill,
            { backgroundColor: colors.muted, flexDirection: rowDirection },
          ]}
        >
          <Ionicons name="resize-outline" size={14} color={colors.primary} />
          <Text
            style={[
              styles.metaText,
              { color: colors.foreground, textAlign, writingDirection },
            ]}
          >
            {unit.area} sqm
          </Text>
        </View>
      </View>

      <View style={[styles.detailsRow, { flexDirection: rowDirection }]}>
        <View style={styles.detailBlock}>
          <Text
            style={[
              styles.detailValue,
              { color: colors.foreground, textAlign, writingDirection },
            ]}
          >
            {unit.bedrooms}
          </Text>
          <Text
            style={[
              styles.detailLabel,
              {
                color: colors.mutedForeground,
                textAlign,
                writingDirection,
              },
            ]}
          >
            {t("bedrooms")}
          </Text>
        </View>
        <View style={styles.detailDivider} />
        <View style={styles.detailBlock}>
          <Text
            style={[
              styles.detailValue,
              { color: colors.foreground, textAlign, writingDirection },
            ]}
          >
            {unit.bathrooms}
          </Text>
          <Text
            style={[
              styles.detailLabel,
              {
                color: colors.mutedForeground,
                textAlign,
                writingDirection,
              },
            ]}
          >
            {t("bathrooms")}
          </Text>
        </View>
        <View style={styles.detailDivider} />
        <View style={styles.detailBlock}>
          <Text
            style={[
              styles.detailValue,
              { color: colors.foreground, textAlign, writingDirection },
            ]}
          >
            {unit.floor}
          </Text>
          <Text
            style={[
              styles.detailLabel,
              {
                color: colors.mutedForeground,
                textAlign,
                writingDirection,
              },
            ]}
          >
            {t("floor")}
          </Text>
        </View>
      </View>

      <View style={[styles.footerRow, { flexDirection: rowDirection }]}>
        <Text
          style={[
            styles.priceText,
            {
              color: colors.primary,
              textAlign,
              writingDirection,
            },
          ]}
        >
          EGP {unit.price.toLocaleString()}
        </Text>
        <View style={[styles.linkRow, { flexDirection: rowDirection }]}>
          <Text style={[styles.linkText, { color: colors.primary }]}>
            {isArabic ? "التفاصيل" : "Details"}
          </Text>
          <Ionicons
            name={isArabic ? "arrow-back" : "arrow-forward"}
            size={14}
            color={colors.primary}
          />
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 26,
    padding: 18,
    borderWidth: 1,
    gap: 16,
    overflow: "hidden",
    shadowColor: "#0f172a",
    shadowOffset: {
      width: 0,
      height: 12,
    },
    shadowOpacity: 0.1,
    shadowRadius: 22,
    elevation: 7,
    borderTopWidth: 1,
    borderTopColor: "rgba(255,255,255,0.55)",
  },
  headerRow: {
    justifyContent: "space-between",
    alignItems: "flex-start",
    gap: 12,
  },
  headerStart: {
    flex: 1,
    alignItems: "center",
    gap: 12,
  },
  iconShell: {
    width: 52,
    height: 52,
    borderRadius: 18,
    alignItems: "center",
    justifyContent: "center",
  },
  titleWrap: {
    flex: 1,
    gap: 4,
  },
  unitCode: {
    fontSize: 16,
    fontWeight: "800",
  },
  projectName: {
    fontSize: 13,
    lineHeight: 18,
  },
  metaGrid: {
    gap: 10,
    flexWrap: "wrap",
  },
  metaPill: {
    alignItems: "center",
    gap: 8,
    paddingHorizontal: 12,
    paddingVertical: 9,
    borderRadius: 999,
  },
  metaText: {
    fontSize: 12,
    fontWeight: "700",
  },
  detailsRow: {
    alignItems: "center",
    gap: 14,
  },
  detailBlock: {
    flex: 1,
    alignItems: "center",
    gap: 4,
  },
  detailValue: {
    fontSize: 18,
    fontWeight: "800",
  },
  detailLabel: {
    fontSize: 12,
    fontWeight: "500",
  },
  detailDivider: {
    width: 1,
    height: 28,
    backgroundColor: "rgba(148,163,184,0.25)",
  },
  footerRow: {
    justifyContent: "space-between",
    alignItems: "center",
    gap: 12,
  },
  priceText: {
    fontSize: 15,
    fontWeight: "800",
  },
  linkRow: {
    alignItems: "center",
    gap: 6,
  },
  linkText: {
    fontSize: 13,
    fontWeight: "700",
  },
});



