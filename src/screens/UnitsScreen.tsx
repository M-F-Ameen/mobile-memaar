import React, { useEffect, useState } from "react";
import { ScrollView, StyleSheet, View, useWindowDimensions } from "react-native";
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

const styles = StyleSheet.create({});
