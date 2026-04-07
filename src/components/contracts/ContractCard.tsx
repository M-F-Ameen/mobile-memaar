import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import type { ThemeColors } from "@/constants/theme";
import StatusBadge from "@/components/StatusBadge";
import { getContractStatusLabel, getContractTypeLabel } from "@/utils/labels";
import type { Contract } from "@/types";

type ContractCardProps = {
  contract: Contract;
  colors: ThemeColors;
  isRTL: boolean;
  t: (key: string) => string;
  onPress: () => void;
};

export default function ContractCard({
  contract,
  colors,
  isRTL,
  t,
  onPress,
}: ContractCardProps) {
  const rowDirection = isRTL ? "row-reverse" : "row";
  const textAlign = isRTL ? "right" : "left";

  return (
    <TouchableOpacity
      testID={`contract-item-${contract.id}`}
      onPress={onPress}
      style={[
        styles.card,
        {
          backgroundColor: colors.card,
          borderColor: colors.border,
          direction: isRTL ? "rtl" : "ltr",
        },
      ]}
    >
      <View
        pointerEvents="none"
        style={[styles.glow, { backgroundColor: colors.primary + "10" }]}
      />

      <View style={[styles.headerRow, { flexDirection: rowDirection }]}>
        <View style={[styles.headerStart, { flexDirection: rowDirection }]}>
          <View
            style={[
              styles.iconShell,
              { backgroundColor: colors.primary + "14" },
            ]}
          >
            <Ionicons
              name="document-text-outline"
              size={22}
              color={colors.primary}
            />
          </View>
          <View style={styles.titleWrap}>
            <Text
              style={[
                styles.contractNumber,
                {
                  color: colors.foreground,
                  textAlign,
                  writingDirection: isRTL ? "rtl" : "ltr",
                },
              ]}
            >
              {contract.number}
            </Text>
            <Text
              style={[
                styles.contractType,
                {
                  color: colors.mutedForeground,
                  textAlign,
                  writingDirection: isRTL ? "rtl" : "ltr",
                },
              ]}
            >
              {getContractTypeLabel(contract.type, t)}
            </Text>
          </View>
        </View>

        <StatusBadge
          status={contract.status}
          label={getContractStatusLabel(contract.status, t)}
        />
      </View>

      <View style={[styles.metaRow, { flexDirection: rowDirection }]}>
        <View
          style={[
            styles.metaPill,
            { backgroundColor: colors.muted, flexDirection: rowDirection },
          ]}
        >
          <Ionicons name="home-outline" size={14} color={colors.primary} />
          <Text style={[styles.metaText, { color: colors.foreground }]}>
            {t("unit")}: {contract.unit}
          </Text>
        </View>
        <View
          style={[
            styles.metaPill,
            { backgroundColor: colors.muted, flexDirection: rowDirection },
          ]}
        >
          <Ionicons name="cash-outline" size={14} color={colors.primary} />
          <Text style={[styles.metaText, { color: colors.foreground }]}>
            EGP {contract.value.toLocaleString()}
          </Text>
        </View>
      </View>

      <View style={[styles.footerRow, { flexDirection: rowDirection }]}>
        <Text
          style={[
            styles.valueText,
            {
              color: colors.accent,
              textAlign,
              writingDirection: isRTL ? "rtl" : "ltr",
            },
          ]}
        >
          EGP {contract.value.toLocaleString()}
        </Text>
        <View style={[styles.linkRow, { flexDirection: rowDirection }]}>
          <Text style={[styles.linkText, { color: colors.primary }]}>
            {isRTL ? "التفاصيل" : "Details"}
          </Text>
          <Ionicons
            name={isRTL ? "chevron-back" : "chevron-forward"}
            size={18}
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
    gap: 16,
    borderWidth: 1,
    overflow: "hidden",
  },
  glow: {
    position: "absolute",
    top: -24,
    right: -10,
    width: 120,
    height: 120,
    borderRadius: 999,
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
  contractNumber: {
    fontSize: 16,
    fontWeight: "800",
  },
  contractType: {
    fontSize: 13,
    lineHeight: 18,
  },
  metaRow: {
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
  footerRow: {
    justifyContent: "space-between",
    alignItems: "center",
    gap: 12,
  },
  valueText: {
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
