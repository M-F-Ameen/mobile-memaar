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
import ScreenHeader from "@/components/ScreenHeader";
import { SkeletonList } from "@/components/SkeletonCard";
import UnitCard from "@/components/units/UnitCard";
import { useLanguage } from "@/context/LanguageContext";
import { useTheme } from "@/context/ThemeContext";
import { api } from "@/services/api";
import type { Unit } from "@/types";
import type { RootNavigationProp } from "@/navigation/types";

export default function UnitsScreen() {
  const { t, isRTL } = useLanguage();
  const { colors } = useTheme();
  const nav = useNavigation<RootNavigationProp>();
  const { width } = useWindowDimensions();
  const [loading, setLoading] = useState(true);
  const [units, setUnits] = useState<Unit[]>([]);

  const textAlign = isRTL ? "right" : "left";
  const rowDirection = isRTL ? "row-reverse" : "row";
  const isCompact = width < 380;
  const horizontalPadding = isCompact ? 16 : 20;

  useEffect(() => {
    api.getUnits().then((data) => {
      setUnits(data);
      setLoading(false);
    });
  }, []);

  const summaryStats = useMemo(() => {
    const activeUnits = units.filter((unit) => unit.status === "active").length;
    const deliveredUnits = units.filter((unit) => unit.status === "handover").length;
    const totalArea = units.reduce((sum, unit) => sum + unit.area, 0);

    return [
      {
        key: "count",
        label: isRTL ? "إجمالي الوحدات" : "Total Units",
        value: units.length.toString(),
        tone: colors.primary,
      },
      {
        key: "active",
        label: t("active"),
        value: activeUnits.toString(),
        tone: colors.success,
      },
      {
        key: "delivered",
        label: t("handover"),
        value: deliveredUnits.toString(),
        tone: colors.accent,
      },
      {
        key: "area",
        label: t("totalArea"),
        value: `${totalArea} sqm`,
        tone: colors.primary,
      },
    ];
  }, [colors.accent, colors.primary, colors.success, isRTL, t, units]);

  if (loading) {
    return (
      <View
        style={{
          flex: 1,
          backgroundColor: colors.background,
          direction: isRTL ? "rtl" : "ltr",
        }}
      >
        <ScreenHeader title={t("myUnits")} showBack={false} />
        <SkeletonList />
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
      testID="units-screen"
    >
      <ScreenHeader
        title={t("myUnits")}
        showBack={false}
        rightAction={
          <IconActionButton
            icon="notifications-outline"
            onPress={() => nav.navigate("Notifications")}
            iconColor={colors.foreground}
            boxed={false}
            testID="units-notifications-button"
            badgeCount={3}
            badgeBackgroundColor="#d71920"
            badgeTextColor="#fff"
            badgeAlign={isRTL ? "left" : "right"}
          />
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
                {isRTL ? "محفظة الوحدات" : "Your Property Portfolio"}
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
                  ? "عرض سريع ومنظم لجميع وحداتك مع الحالة والمساحة والتفاصيل الأساسية."
                  : "A clean overview of all your units with status, area, and key details."}
              </Text>
            </View>
            <View
              style={[
                styles.heroIconShell,
                { backgroundColor: colors.primary + "14" },
              ]}
            >
              <Ionicons name="business-outline" size={24} color={colors.primary} />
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

        {units.map((unit) => (
          <UnitCard
            key={unit.id}
            unit={unit}
            colors={colors}
            isRTL={isRTL}
            t={t}
            onPress={() => nav.navigate("UnitDetail", { id: unit.id })}
          />
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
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
