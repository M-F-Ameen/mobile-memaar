import React, { useEffect, useState } from "react";
import { ScrollView, View, useWindowDimensions } from "react-native";
import { useNavigation } from "@react-navigation/native";
import ScreenHeader from "@/components/ScreenHeader";
import { SkeletonList } from "@/components/SkeletonCard";
import UnitCard from "@/components/units/UnitCard";
import { useLanguage } from "@/context/LanguageContext";
import { useTheme } from "@/context/ThemeContext";
import { api } from "@/services/api";
import { useLayoutDefaults } from "@/utils/layoutDefaults";
import type { RootNavigationProp } from "@/navigation/types";
import type { Unit } from "@/types";

export default function UnitsScreen() {
  const { t } = useLanguage();
  const { colors } = useTheme();
  const nav = useNavigation<RootNavigationProp>();
  const { width } = useWindowDimensions();
  const [loading, setLoading] = useState(true);
  const [units, setUnits] = useState<Unit[]>([]);
  const { direction, isArabic } = useLayoutDefaults();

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
          direction,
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
        direction,
      }}
      testID="units-screen"
    >
      <ScreenHeader
        title={t("myUnits")}
        showBack={false}
        notificationTestID="units-notifications-button"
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
            isArabic={isArabic}
            t={t}
            onPress={() => nav.navigate("UnitDetail", { id: unit.id })}
          />
        ))}
      </ScrollView>
    </View>
  );
}



