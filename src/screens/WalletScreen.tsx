import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useLanguage } from "@/context/LanguageContext";
import { useTheme } from "@/context/ThemeContext";
import { api } from "@/services/api";
import ScreenHeader from "@/components/ScreenHeader";
import { SkeletonList } from "@/components/SkeletonCard";
import { useCountUp } from "@/hooks/useCountUp";
import { COUNT_UP_DURATION_MS, POINTS_TO_EGP_RATIO } from "@/constants";
import type { User } from "@/types";

export default function WalletScreen() {
  const { t, isRTL } = useLanguage();
  const { colors } = useTheme();
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState<User | null>(null);

  // RTL/LTR layout helpers
  const rowDirection = isRTL ? "row-reverse" : "row";
  const textAlign = isRTL ? "right" : "left";
  const alignStart = isRTL ? "flex-end" : "flex-start";

  useEffect(() => {
    api.getUser().then((data) => {
      setUser(data);
      setLoading(false);
    });
  }, []);

  const pointsCount = useCountUp(
    user?.points ?? 0,
    COUNT_UP_DURATION_MS,
    !loading,
  );

  if (loading || !user)
    return (
      <View
        style={{
          flex: 1,
          backgroundColor: colors.background,
          direction: isRTL ? "rtl" : "ltr",
        }}
      >
        <ScreenHeader title={t("myWallet")} showBack={false} />
        <SkeletonList count={3} />
      </View>
    );

  const stats = [
    {
      label: t("pendingStat"),
      value: user.pendingPoints,
      icon: "time-outline" as const,
      color: colors.warning,
    },
    {
      label: t("redeemed"),
      value: user.redeemedPoints,
      icon: "gift-outline" as const,
      color: colors.success,
    },
    {
      label: t("expired"),
      value: user.expiredPoints,
      icon: "alert-circle-outline" as const,
      color: colors.destructive,
    },
    {
      label: t("totalEarned"),
      value: user.totalEarned,
      icon: "star-outline" as const,
      color: colors.accent,
    },
  ];

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: colors.background,
        direction: isRTL ? "rtl" : "ltr",
      }}
      testID="wallet-screen"
    >
      <ScreenHeader title={t("myWallet")} showBack={false} />
      <ScrollView
        contentContainerStyle={{
          padding: 20,
          gap: 20,
          paddingBottom: 100,
          direction: isRTL ? "rtl" : "ltr",
        }}
      >
        <View
          style={[
            styles.balanceCard,
            {
              backgroundColor: colors.primary,
              alignItems: isRTL ? "flex-end" : "center",
              direction: isRTL ? "rtl" : "ltr",
            },
          ]}
          testID="points-balance"
        >
          <Text
            style={{
              fontSize: 14,
              color: colors.primaryForeground + "99",
              fontWeight: "500",
              textAlign,
              writingDirection: isRTL ? "rtl" : "ltr",
            }}
          >
            {t("availablePoints")}
          </Text>
          <Text
            style={{
              fontSize: 44,
              fontWeight: "700",
              color: colors.primaryForeground,
              marginTop: 12,
              textAlign,
              writingDirection: isRTL ? "rtl" : "ltr",
            }}
          >
            {pointsCount.toLocaleString()}
          </Text>
          <Text
            style={{
              fontSize: 14,
              color: colors.primaryForeground + "70",
              marginTop: 8,
              textAlign,
              writingDirection: isRTL ? "rtl" : "ltr",
            }}
          >
            ≈ EGP {(user.points / POINTS_TO_EGP_RATIO).toLocaleString()}
          </Text>
        </View>
        <View
          style={[styles.statsGrid, { direction: isRTL ? "rtl" : "ltr" }]}
          testID="wallet-stats"
        >
          {stats.map(({ label, value, icon, color }) => (
            <View
              key={label}
              style={[
                styles.statCard,
                {
                  backgroundColor: colors.card,
                  borderColor: colors.border,
                  alignItems: alignStart,
                  direction: isRTL ? "rtl" : "ltr",
                },
              ]}
            >
              <View
                style={{
                  flexDirection: rowDirection,
                  alignItems: "center",
                  justifyContent: "space-between",
                  width: "100%",
                  marginBottom: 12,
                  direction: isRTL ? "rtl" : "ltr",
                }}
              >
                <View
                  style={[styles.statIcon, { backgroundColor: color + "15" }]}
                >
                  <Ionicons name={icon} size={24} color={color} />
                </View>
              </View>
              <View
                style={{
                  flexDirection: "column",
                  alignItems: alignStart,
                  width: "100%",
                  direction: isRTL ? "rtl" : "ltr",
                }}
              >
                <Text
                  style={{
                    fontSize: 22,
                    fontWeight: "700",
                    color: colors.foreground,
                    textAlign,
                    writingDirection: isRTL ? "rtl" : "ltr",
                  }}
                >
                  {value.toLocaleString()}
                </Text>
                <Text
                  style={{
                    fontSize: 13,
                    color: colors.mutedForeground,
                    marginTop: 4,
                    textAlign,
                    writingDirection: isRTL ? "rtl" : "ltr",
                  }}
                >
                  {label}
                </Text>
              </View>
            </View>
          ))}
        </View>
        <TouchableOpacity
          testID="view-history-button"
          style={[
            styles.historyBtn,
            {
              borderColor: colors.primary,
              direction: isRTL ? "rtl" : "ltr",
            },
          ]}
        >
          <Text
            style={{
              fontSize: 15,
              fontWeight: "600",
              color: colors.primary,
              textAlign,
              writingDirection: isRTL ? "rtl" : "ltr",
            }}
          >
            {t("viewTransactionHistory")}
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}
const styles = StyleSheet.create({
  balanceCard: { borderRadius: 24, padding: 32 },
  statsGrid: { flexDirection: "row", flexWrap: "wrap", gap: 16 },
  statCard: { width: "47%", borderRadius: 24, padding: 20, borderWidth: 1 },
  statIcon: {
    width: 48,
    height: 48,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 12,
  },
  historyBtn: {
    paddingVertical: 16,
    borderRadius: 24,
    borderWidth: 1.5,
    alignItems: "center",
  },
});
