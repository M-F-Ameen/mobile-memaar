import React, { useEffect, useMemo, useState } from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import IconActionButton from "@/components/IconActionButton";
import ContractCard from "@/components/contracts/ContractCard";
import ScreenHeader from "@/components/ScreenHeader";
import { useLanguage } from "@/context/LanguageContext";
import { useTheme } from "@/context/ThemeContext";
import { api } from "@/services/api";
import type { Contract } from "@/types";
import type { RootNavigationProp } from "@/navigation/types";

export default function ContractsScreen() {
  const { t, isRTL } = useLanguage();
  const { colors } = useTheme();
  const nav = useNavigation<RootNavigationProp>();
  const { width } = useWindowDimensions();
  const [contracts, setContracts] = useState<Contract[]>([]);

  const rowDirection = isRTL ? "row-reverse" : "row";
  const textAlign = isRTL ? "right" : "left";
  const isCompact = width < 380;
  const horizontalPadding = isCompact ? 16 : 20;

  useEffect(() => {
    api.getContracts().then(setContracts);
  }, []);

  const summaryStats = useMemo(() => {
    const activeContracts = contracts.filter((contract) => contract.status === "active").length;
    const completedContracts = contracts.filter(
      (contract) => contract.status === "completed"
    ).length;
    const totalValue = contracts.reduce((sum, contract) => sum + contract.value, 0);

    return [
      {
        key: "count",
        label: isRTL ? "إجمالي العقود" : "Total Contracts",
        value: contracts.length.toString(),
        tone: colors.primary,
      },
      {
        key: "active",
        label: t("active"),
        value: activeContracts.toString(),
        tone: colors.success,
      },
      {
        key: "completed",
        label: t("completed"),
        value: completedContracts.toString(),
        tone: colors.accent,
      },
      {
        key: "value",
        label: isRTL ? "القيمة الإجمالية" : "Total Value",
        value: `EGP ${Math.round(totalValue / 1000)}k`,
        tone: colors.primary,
      },
    ];
  }, [colors.accent, colors.primary, colors.success, contracts, isRTL, t]);

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: colors.background,
        direction: isRTL ? "rtl" : "ltr",
      }}
      testID="contracts-screen"
    >
      <ScreenHeader
        title={t("myContracts")}
        rightAction={
          <View style={[styles.headerActions, { flexDirection: rowDirection }]}>
            <IconActionButton
              icon="search-outline"
              onPress={() => nav.navigate("Search")}
              iconColor={colors.foreground}
              boxed={false}
              testID="contracts-search-button"
            />
            <IconActionButton
              icon="notifications-outline"
              onPress={() => nav.navigate("Notifications")}
              iconColor={colors.foreground}
              boxed={false}
              testID="contracts-notifications-button"
              badgeCount={3}
              badgeBackgroundColor="#d71920"
              badgeTextColor="#fff"
              badgeAlign={isRTL ? "left" : "right"}
            />
          </View>
        }
      />
      <ScrollView
        contentContainerStyle={{
          paddingHorizontal: horizontalPadding,
          paddingBottom: 100,
          gap: 16,
        }}
      >
        <View
          style={[
            styles.heroCard,
            {
              backgroundColor: colors.card,
              borderColor: colors.border,
            },
          ]}
        >
          <View
            pointerEvents="none"
            style={[styles.heroGlow, { backgroundColor: colors.primary + "10" }]}
          />
          <View style={[styles.heroTopRow, { flexDirection: rowDirection }]}>
            <View style={styles.heroCopy}>
              <Text
                style={[
                  styles.heroTitle,
                  {
                    color: colors.foreground,
                    textAlign,
                    writingDirection: isRTL ? "rtl" : "ltr",
                  },
                ]}
              >
                {isRTL ? "ملف العقود" : "Contract Overview"}
              </Text>
              <Text
                style={[
                  styles.heroSubtitle,
                  {
                    color: colors.mutedForeground,
                    textAlign,
                    writingDirection: isRTL ? "rtl" : "ltr",
                  },
                ]}
              >
                {isRTL
                  ? "متابعة جميع عقودك وقيمتها وحالتها في واجهة أوضح وأسهل."
                  : "Track every contract, its status, and its value in one clearer view."}
              </Text>
            </View>
            <View
              style={[
                styles.heroIconShell,
                { backgroundColor: colors.primary + "14" },
              ]}
            >
              <Ionicons
                name="document-text-outline"
                size={24}
                color={colors.primary}
              />
            </View>
          </View>

          <View style={[styles.statsGrid, { flexDirection: rowDirection }]}>
            {summaryStats.map((item) => (
              <View
                key={item.key}
                style={[
                  styles.statCard,
                  {
                    backgroundColor: colors.muted,
                    borderColor: colors.border,
                  },
                ]}
              >
                <Text style={[styles.statValue, { color: item.tone }]}>
                  {item.value}
                </Text>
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
                  {item.label}
                </Text>
              </View>
            ))}
          </View>
        </View>

        {contracts.map((contract) => (
          <ContractCard
            key={contract.id}
            contract={contract}
            colors={colors}
            isRTL={isRTL}
            t={t}
            onPress={() => nav.navigate("ContractDetail", { id: contract.id })}
          />
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  headerActions: {
    gap: 12,
  },
  heroCard: {
    marginTop: 6,
    borderRadius: 26,
    padding: 18,
    borderWidth: 1,
    overflow: "hidden",
    gap: 16,
  },
  heroGlow: {
    position: "absolute",
    top: -30,
    right: -12,
    width: 140,
    height: 140,
    borderRadius: 999,
  },
  heroTopRow: {
    justifyContent: "space-between",
    alignItems: "flex-start",
    gap: 14,
  },
  heroCopy: {
    flex: 1,
    gap: 6,
  },
  heroTitle: {
    fontSize: 20,
    fontWeight: "800",
  },
  heroSubtitle: {
    fontSize: 13,
    lineHeight: 20,
  },
  heroIconShell: {
    width: 52,
    height: 52,
    borderRadius: 18,
    alignItems: "center",
    justifyContent: "center",
  },
  statsGrid: {
    flexWrap: "wrap",
    gap: 10,
  },
  statCard: {
    width: "47.5%",
    minHeight: 82,
    borderRadius: 18,
    borderWidth: 1,
    padding: 14,
    justifyContent: "center",
    gap: 6,
  },
  statValue: {
    fontSize: 22,
    fontWeight: "800",
  },
  statLabel: {
    fontSize: 12,
    fontWeight: "600",
  },
});
