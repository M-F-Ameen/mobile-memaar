import React, { useEffect, useMemo, useState } from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import ScreenHeader from "@/components/ScreenHeader";
import { SkeletonList } from "@/components/SkeletonCard";
import { useLanguage } from "@/context/LanguageContext";
import { useTheme } from "@/context/ThemeContext";
import { COUNT_UP_DURATION_MS, POINTS_TO_EGP_RATIO } from "@/constants";
import { api } from "@/services/api";
import type { User } from "@/types";
import { useCountUp } from "@/hooks/useCountUp";

type WalletStat = {
  key: string;
  label: string;
  value: number;
  icon: keyof typeof Ionicons.glyphMap;
  tone: string;
  surface: string;
};

type WalletStatCardProps = {
  stat: WalletStat;
  colors: ReturnType<typeof useTheme>["colors"];
  isRTL: boolean;
};

type WalletInsightProps = {
  label: string;
  value: string;
  icon: keyof typeof Ionicons.glyphMap;
  valueColor: string;
  colors: ReturnType<typeof useTheme>["colors"];
  isRTL: boolean;
};

function WalletStatCard({ stat, colors, isRTL }: WalletStatCardProps) {
  const rowDirection = isRTL ? "row-reverse" : "row";
  const textAlign = isRTL ? "right" : "left";

  return (
    <View
      style={[
        styles.statCard,
        {
          backgroundColor: colors.card,
          borderColor: colors.border,
          direction: isRTL ? "rtl" : "ltr",
        },
      ]}
    >
      <View
        pointerEvents="none"
        style={[styles.statCardGlow, { backgroundColor: stat.surface }]}
      />
      <View
        style={[styles.statCardHeader, { flexDirection: rowDirection }]}
      >
        <View
          style={[
            styles.statIconShell,
            { backgroundColor: stat.surface, borderColor: stat.tone + "35" },
          ]}
        >
          <Ionicons name={stat.icon} size={20} color={stat.tone} />
        </View>
        <Text style={[styles.statValue, { color: colors.foreground, textAlign }]}>
          {stat.value.toLocaleString()}
        </Text>
      </View>
      <Text
        style={[
          styles.statLabel,
          {
            color: colors.mutedForeground,
            textAlign,
            writingDirection: isRTL ? "rtl" : "ltr",
          },
        ]}
      >
        {stat.label}
      </Text>
    </View>
  );
}

function WalletInsight({
  label,
  value,
  icon,
  valueColor,
  colors,
  isRTL,
}: WalletInsightProps) {
  const rowDirection = isRTL ? "row-reverse" : "row";
  const textAlign = isRTL ? "right" : "left";

  return (
    <View
      style={[
        styles.insightRow,
        {
          flexDirection: rowDirection,
          borderColor: colors.border,
          backgroundColor: colors.card,
        },
      ]}
    >
      <View style={[styles.insightIconShell, { backgroundColor: colors.muted }]}>
        <Ionicons name={icon} size={18} color={valueColor} />
      </View>
      <View style={styles.insightCopy}>
        <Text
          style={[
            styles.insightLabel,
            {
              color: colors.mutedForeground,
              textAlign,
              writingDirection: isRTL ? "rtl" : "ltr",
            },
          ]}
        >
          {label}
        </Text>
        <Text
          style={[
            styles.insightValue,
            {
              color: valueColor,
              textAlign,
              writingDirection: isRTL ? "rtl" : "ltr",
            },
          ]}
        >
          {value}
        </Text>
      </View>
    </View>
  );
}

export default function WalletScreen() {
  const { t, isRTL } = useLanguage();
  const { colors } = useTheme();
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState<User | null>(null);

  const textAlign = isRTL ? "right" : "left";
  const rowDirection = isRTL ? "row-reverse" : "row";

  useEffect(() => {
    api.getUser().then((data) => {
      setUser(data);
      setLoading(false);
    });
  }, []);

  const pointsCount = useCountUp(user?.points ?? 0, COUNT_UP_DURATION_MS, !loading);

  const walletValueLabel = useMemo(() => {
    if (!user) return "EGP 0";
    return `EGP ${(user.points / POINTS_TO_EGP_RATIO).toLocaleString()}`;
  }, [user]);

  const stats: WalletStat[] = useMemo(
    () => [
      {
        key: "pending",
        label: t("pendingStat"),
        value: user?.pendingPoints ?? 0,
        icon: "time-outline",
        tone: colors.warning,
        surface: colors.warning + "14",
      },
      {
        key: "redeemed",
        label: t("redeemed"),
        value: user?.redeemedPoints ?? 0,
        icon: "gift-outline",
        tone: colors.success,
        surface: colors.success + "14",
      },
      {
        key: "expired",
        label: t("expired"),
        value: user?.expiredPoints ?? 0,
        icon: "alert-circle-outline",
        tone: colors.destructive,
        surface: colors.destructive + "12",
      },
      {
        key: "earned",
        label: t("totalEarned"),
        value: user?.totalEarned ?? 0,
        icon: "sparkles-outline",
        tone: colors.accent,
        surface: colors.accent + "14",
      },
    ],
    [colors.accent, colors.destructive, colors.success, colors.warning, t, user]
  );

  if (loading || !user) {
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
  }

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
          gap: 18,
          paddingBottom: 100,
          direction: isRTL ? "rtl" : "ltr",
        }}
      >
        <View
          style={[
            styles.heroCard,
            {
              backgroundColor: colors.primary,
              borderColor: colors.primaryForeground + "18",
              direction: isRTL ? "rtl" : "ltr",
            },
          ]}
          testID="points-balance"
        >
          <View
            pointerEvents="none"
            style={[
              styles.heroHighlight,
              { backgroundColor: colors.primaryForeground + "12" },
            ]}
          />
          <View
            pointerEvents="none"
            style={[
              styles.heroGlow,
              { backgroundColor: colors.primaryForeground + "10" },
            ]}
          />
          <View
            style={[styles.heroTopRow, { flexDirection: rowDirection }]}
          >
            <View style={styles.heroTitleWrap}>
              <Text
                style={[
                  styles.heroEyebrow,
                  {
                    color: colors.primaryForeground + "b8",
                    textAlign,
                    writingDirection: isRTL ? "rtl" : "ltr",
                  },
                ]}
              >
                {t("availablePoints")}
              </Text>
              <Text
                style={[
                  styles.heroTier,
                  {
                    color: colors.primaryForeground,
                    textAlign,
                    writingDirection: isRTL ? "rtl" : "ltr",
                  },
                ]}
              >
                {user.tier}
              </Text>
            </View>
            <View
              style={[
                styles.heroBadge,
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
                  styles.heroBadgeText,
                  { color: colors.primaryForeground },
                ]}
              >
                {t("wallet")}
              </Text>
            </View>
          </View>

          <Text
            style={[
              styles.heroPoints,
              {
                color: colors.primaryForeground,
                textAlign,
                writingDirection: isRTL ? "rtl" : "ltr",
              },
            ]}
          >
            {pointsCount.toLocaleString()}
          </Text>

          <Text
            style={[
              styles.heroSubvalue,
              {
                color: colors.primaryForeground + "cc",
                textAlign,
                writingDirection: isRTL ? "rtl" : "ltr",
              },
            ]}
          >
            {"≈ "}
            {walletValueLabel}
          </Text>

          <View
            style={[
              styles.heroFooterRow,
              { flexDirection: rowDirection, alignSelf: isRTL ? "flex-end" : "flex-start" },
            ]}
          >
            <View
              style={[
                styles.heroFooterChip,
                { backgroundColor: colors.primaryForeground + "14" },
              ]}
            >
              <Ionicons
                name="time-outline"
                size={14}
                color={colors.primaryForeground}
              />
              <Text
                style={[
                  styles.heroFooterChipText,
                  { color: colors.primaryForeground },
                ]}
              >
                {user.pendingPoints.toLocaleString()} {t("pending")}
              </Text>
            </View>
            <View
              style={[
                styles.heroFooterChip,
                { backgroundColor: colors.primaryForeground + "14" },
              ]}
            >
              <Ionicons
                name="cash-outline"
                size={14}
                color={colors.primaryForeground}
              />
              <Text
                style={[
                  styles.heroFooterChipText,
                  { color: colors.primaryForeground },
                ]}
              >
                {walletValueLabel}
              </Text>
            </View>
          </View>
        </View>

        <View
          style={[styles.statsGrid, { direction: isRTL ? "rtl" : "ltr" }]}
          testID="wallet-stats"
        >
          {stats.map((stat) => (
            <WalletStatCard
              key={stat.key}
              stat={stat}
              colors={colors}
              isRTL={isRTL}
            />
          ))}
        </View>

        <View
          style={[
            styles.summaryCard,
            {
              backgroundColor: colors.card,
              borderColor: colors.border,
              direction: isRTL ? "rtl" : "ltr",
            },
          ]}
        >
          <Text
            style={[
              styles.summaryTitle,
              {
                color: colors.foreground,
                textAlign,
                writingDirection: isRTL ? "rtl" : "ltr",
              },
            ]}
          >
            {isRTL ? "ملخص المحفظة" : "Wallet Summary"}
          </Text>
          <Text
            style={[
              styles.summarySubtitle,
              {
                color: colors.mutedForeground,
                textAlign,
                writingDirection: isRTL ? "rtl" : "ltr",
              },
            ]}
          >
            {isRTL
              ? "متابعة الرصيد والنقاط المستخدمة والمنتهية في مكان واحد."
              : "Track your balance, redeemed points, and expiring points in one place."}
          </Text>

          <View style={styles.insightsList}>
            <WalletInsight
              label={t("totalEarned")}
              value={user.totalEarned.toLocaleString()}
              icon="trending-up-outline"
              valueColor={colors.accent}
              colors={colors}
              isRTL={isRTL}
            />
            <WalletInsight
              label={t("redeemed")}
              value={user.redeemedPoints.toLocaleString()}
              icon="gift-outline"
              valueColor={colors.success}
              colors={colors}
              isRTL={isRTL}
            />
            <WalletInsight
              label={t("expired")}
              value={user.expiredPoints.toLocaleString()}
              icon="alert-circle-outline"
              valueColor={colors.destructive}
              colors={colors}
              isRTL={isRTL}
            />
          </View>
        </View>

        <TouchableOpacity
          testID="view-history-button"
          style={[
            styles.historyButton,
            {
              backgroundColor: colors.card,
              borderColor: colors.border,
              flexDirection: rowDirection,
            },
          ]}
        >
          <View style={[styles.historyIconShell, { backgroundColor: colors.primary + "14" }]}>
            <Ionicons name="receipt-outline" size={18} color={colors.primary} />
          </View>
          <View style={styles.historyCopy}>
            <Text
              style={[
                styles.historyTitle,
                {
                  color: colors.foreground,
                  textAlign,
                  writingDirection: isRTL ? "rtl" : "ltr",
                },
              ]}
            >
              {t("viewTransactionHistory")}
            </Text>
            <Text
              style={[
                styles.historySubtitle,
                {
                  color: colors.mutedForeground,
                  textAlign,
                  writingDirection: isRTL ? "rtl" : "ltr",
                },
              ]}
            >
              {isRTL
                ? "عرض جميع العمليات والمكافآت والاستبدالات."
                : "See all point activity, rewards, and redemptions."}
            </Text>
          </View>
          <Ionicons
            name={isRTL ? "arrow-back" : "arrow-forward"}
            size={18}
            color={colors.primary}
          />
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  heroCard: {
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
  heroHighlight: {
    position: "absolute",
    top: 0,
    left: 16,
    right: 16,
    height: 12,
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
  },
  heroGlow: {
    position: "absolute",
    top: -44,
    right: -12,
    width: 180,
    height: 140,
    borderRadius: 999,
    transform: [{ rotate: "-16deg" }],
  },
  heroTopRow: {
    justifyContent: "space-between",
    alignItems: "flex-start",
    gap: 12,
  },
  heroTitleWrap: {
    flexShrink: 1,
    gap: 6,
  },
  heroEyebrow: {
    fontSize: 13,
    fontWeight: "600",
    letterSpacing: 0.3,
  },
  heroTier: {
    fontSize: 13,
    fontWeight: "700",
    letterSpacing: 1.2,
  },
  heroBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 18,
  },
  heroBadgeText: {
    fontSize: 12,
    fontWeight: "700",
  },
  heroPoints: {
    marginTop: 20,
    fontSize: 42,
    fontWeight: "800",
    letterSpacing: 0.4,
  },
  heroSubvalue: {
    marginTop: 8,
    fontSize: 15,
    fontWeight: "500",
  },
  heroFooterRow: {
    marginTop: 18,
    gap: 10,
    flexWrap: "wrap",
  },
  heroFooterChip: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    paddingHorizontal: 12,
    paddingVertical: 9,
    borderRadius: 18,
  },
  heroFooterChipText: {
    fontSize: 12,
    fontWeight: "700",
  },
  statsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 14,
  },
  statCard: {
    width: "47.5%",
    minHeight: 132,
    borderRadius: 22,
    padding: 18,
    borderWidth: 1,
    overflow: "hidden",
  },
  statCardGlow: {
    position: "absolute",
    top: -18,
    right: -12,
    width: 96,
    height: 96,
    borderRadius: 999,
  },
  statCardHeader: {
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 18,
    gap: 10,
  },
  statIconShell: {
    width: 42,
    height: 42,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
  },
  statValue: {
    fontSize: 24,
    fontWeight: "800",
  },
  statLabel: {
    fontSize: 13,
    lineHeight: 18,
    fontWeight: "500",
  },
  summaryCard: {
    borderRadius: 24,
    padding: 20,
    borderWidth: 1,
  },
  summaryTitle: {
    fontSize: 18,
    fontWeight: "700",
  },
  summarySubtitle: {
    marginTop: 8,
    fontSize: 13,
    lineHeight: 20,
  },
  insightsList: {
    marginTop: 18,
    gap: 12,
  },
  insightRow: {
    alignItems: "center",
    gap: 12,
    padding: 14,
    borderRadius: 18,
    borderWidth: 1,
  },
  insightIconShell: {
    width: 40,
    height: 40,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
  },
  insightCopy: {
    flex: 1,
    gap: 4,
  },
  insightLabel: {
    fontSize: 12,
    fontWeight: "500",
  },
  insightValue: {
    fontSize: 16,
    fontWeight: "700",
  },
  historyButton: {
    alignItems: "center",
    gap: 12,
    padding: 18,
    borderRadius: 24,
    borderWidth: 1,
  },
  historyIconShell: {
    width: 44,
    height: 44,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
  },
  historyCopy: {
    flex: 1,
    gap: 4,
  },
  historyTitle: {
    fontSize: 15,
    fontWeight: "700",
  },
  historySubtitle: {
    fontSize: 12,
    lineHeight: 18,
  },
});
