import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { useLanguage } from "@/context/LanguageContext";
import { useTheme } from "@/context/ThemeContext";
import { api } from "@/services/api";
import ScreenHeader from "@/components/ScreenHeader";
import StatusBadge from "@/components/StatusBadge";
import { SkeletonList } from "@/components/SkeletonCard";
import { getUnitStatusLabel, getUnitTypeLabel } from "@/utils/labels";
import type { Unit } from "@/types";
import type { RootNavigationProp } from "@/navigation/types";

export default function UnitsScreen() {
  const { t, isRTL } = useLanguage();
  const { colors } = useTheme();
  const nav = useNavigation<RootNavigationProp>();
  const [loading, setLoading] = useState(true);
  const [units, setUnits] = useState<Unit[]>([]);
  const rowDirection = isRTL ? "row-reverse" : "row";
  const textAlign = isRTL ? "right" : "left";

  useEffect(() => {
    api.getUnits().then((data) => {
      setUnits(data);
      setLoading(false);
    });
  }, []);

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: colors.background,
        direction: isRTL ? "rtl" : "ltr",
      }}
      testID="units-screen"
    >
      <ScreenHeader title={t("myUnits")} showBack={false} />
      {loading ? (
        <SkeletonList />
      ) : (
        <ScrollView
          contentContainerStyle={{ padding: 20, gap: 16, paddingBottom: 100 }}
        >
          {units.map((unit) => (
            <TouchableOpacity
              key={unit.id}
              testID={`unit-item-${unit.id}`}
              onPress={() => nav.navigate("UnitDetail", { id: unit.id })}
              style={[
                styles.card,
                {
                  backgroundColor: colors.card,
                  borderColor: colors.border,
                  flexDirection: rowDirection,
                },
              ]}
            >
              <View
                style={[
                  styles.icon,
                  { backgroundColor: colors.primary + "15" },
                ]}
              >
                <Ionicons
                  name="business-outline"
                  size={24}
                  color={colors.primaryForeground}
                />
              </View>
              <View
                style={{
                  flex: 1,
                  alignItems: isRTL ? "flex-end" : "flex-start",
                }}
              >
                <Text
                  style={{
                    fontSize: 15,
                    fontWeight: "700",
                    color: colors.foreground,
                    textAlign,
                  }}
                >
                  {unit.code}
                </Text>
                <Text
                  style={{
                    fontSize: 13,
                    color: colors.mutedForeground,
                    marginTop: 2,
                    textAlign,
                  }}
                >
                  {isRTL ? unit.projectAr : unit.project}
                </Text>
                <Text
                  style={{
                    fontSize: 13,
                    color: colors.mutedForeground,
                    textAlign,
                  }}
                >
                  {getUnitTypeLabel(unit.type, t)} · {unit.area} sqm
                </Text>
              </View>
              <StatusBadge
                status={unit.status}
                label={getUnitStatusLabel(unit.status, t)}
              />
            </TouchableOpacity>
          ))}
        </ScrollView>
      )}
    </View>
  );
}
const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 24,
    padding: 20,
    gap: 16,
    borderWidth: 1,
  },
  icon: {
    width: 56,
    height: 56,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
  },
});
