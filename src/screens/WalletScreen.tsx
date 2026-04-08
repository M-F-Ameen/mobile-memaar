import React, { useEffect, useMemo, useState } from "react";
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import ScreenHeader from "@/components/ScreenHeader";
import { SkeletonList } from "@/components/SkeletonCard";
import WalletHeroCard from "@/components/wallet/WalletHeroCard";
import WalletInsightRow from "@/components/wallet/WalletInsightRow";
import WalletStatCard, { type WalletStat } from "@/components/wallet/WalletStatCard";
import { useLanguage } from "@/context/LanguageContext";
import { useTheme } from "@/context/ThemeContext";
import { COUNT_UP_DURATION_MS, POINTS_TO_EGP_RATIO } from "@/constants";
import { api } from "@/services/api";
import type { User } from "@/types";
import { useCountUp } from "@/hooks/useCountUp";
import { useLayoutDefaults } from "@/utils/layoutDefaults";

export default function WalletScreen() {
  const { t } = useLanguage();
  const { colors } = useTheme();
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState<User | null>(null);
  const { direction, isArabic, textAlign, rowDirection, writingDirection } =
    useLayoutDefaults();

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

  const walletSummaryTitle = isArabic ? "ملخص المحفظة" : "Wallet Summary";
  const walletSummarySubtitle = isArabic
    ? "متابعة الرصيد والنقاط المستخدمة والمنتهية في مكان واحد."
    : "Track your balance, redeemed points, and expiring points in one place.";
  const historySubtitle = isArabic
    ? "عرض جميع العمليات والمكافآت والاستبدالات."
    : "See all point activity, rewards, and redemptions.";

  if (loading || !user) {
    return (
      <View
        style={{
          flex: 1,
          backgroundColor: colors.background,
          direction,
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
        direction,
      }}
      testID="wallet-screen"
    >
      <ScreenHeader title={t("myWallet")} showBack={false} />
      <ScrollView
        contentContainerStyle={{
          padding: 20,
          gap: 18,
          paddingBottom: 100,
          direction,
        }}
      >
        <WalletHeroCard
          title={t("availablePoints")}
          tier={user.tier}
          badgeLabel={t("wallet")}
          points={pointsCount.toLocaleString()}
          valueLabel={`≈ ${walletValueLabel}`}
          pendingLabel={`${user.pendingPoints.toLocaleString()} ${t("pending")}`}
          colors={colors}
          isArabic={isArabic}
        />

        <View
          style={styles.statsGrid}
          testID="wallet-stats"
        >
          {stats.map((stat) => (
            <WalletStatCard
              key={stat.key}
              stat={stat}
              colors={colors}
              isArabic={isArabic}
            />
          ))}
        </View>

        <View
          style={[
            styles.summaryCard,
            {
              backgroundColor: colors.card,
              borderColor: colors.border,
            },
          ]}
        >
          <Text
            style={[
              styles.summaryTitle,
              {
                color: colors.foreground,
                textAlign,
                writingDirection,
              },
            ]}
          >
            {walletSummaryTitle}
          </Text>
          <Text
            style={[
              styles.summarySubtitle,
              {
                color: colors.mutedForeground,
                textAlign,
                writingDirection,
              },
            ]}
          >
            {walletSummarySubtitle}
          </Text>

          <View style={styles.insightsList}>
            <WalletInsightRow
              label={t("totalEarned")}
              value={user.totalEarned.toLocaleString()}
              icon="trending-up-outline"
              valueColor={colors.accent}
              colors={colors}
              isArabic={isArabic}
            />
            <WalletInsightRow
              label={t("redeemed")}
              value={user.redeemedPoints.toLocaleString()}
              icon="gift-outline"
              valueColor={colors.success}
              colors={colors}
              isArabic={isArabic}
            />
            <WalletInsightRow
              label={t("expired")}
              value={user.expiredPoints.toLocaleString()}
              icon="alert-circle-outline"
              valueColor={colors.destructive}
              colors={colors}
              isArabic={isArabic}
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
          <View
            style={[
              styles.historyIconShell,
              { backgroundColor: colors.primary + "14" },
            ]}
          >
            <Ionicons name="receipt-outline" size={18} color={colors.primary} />
          </View>
          <View style={styles.historyCopy}>
            <Text
              style={[
                styles.historyTitle,
                {
                  color: colors.foreground,
                  textAlign,
                  writingDirection,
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
                  writingDirection,
                },
              ]}
            >
              {historySubtitle}
            </Text>
          </View>
          <Ionicons
            name={isArabic ? "arrow-back" : "arrow-forward"}
            size={18}
            color={colors.primary}
          />
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  statsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 14,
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



