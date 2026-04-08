import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRoute } from "@react-navigation/native";
import { useLanguage } from "@/context/LanguageContext";
import { useTheme } from "@/context/ThemeContext";
import { api } from "@/services/api";
import ScreenHeader from "@/components/ScreenHeader";
import StatusBadge from "@/components/StatusBadge";
import { getUnitStatusLabel, getUnitTypeLabel } from "@/utils/labels";
import { useLayoutDefaults } from "@/utils/layoutDefaults";
import type { Unit } from "@/types";
import type { RootStackScreenProps } from "@/navigation/types";

export default function UnitDetailScreen() {
  const route = useRoute<RootStackScreenProps<"UnitDetail">["route"]>();
  const { t } = useLanguage();
  const { colors } = useTheme();
  const [tab, setTab] = useState<"details" | "floorplan">("details");
  const [unit, setUnit] = useState<Unit | undefined>();
  const [loading, setLoading] = useState(true);
  const { direction, isArabic, rowDirection, textAlign, writingDirection } =
    useLayoutDefaults();

  useEffect(() => {
    api.getUnitById(route.params.id).then((data) => {
      setUnit(data);
      setLoading(false);
    });
  }, [route.params.id]);

  if (loading)
    return (
      <View
        style={{
          flex: 1,
          backgroundColor: colors.background,
          direction,
        }}
      >
        <ScreenHeader title={t("unitDetails")} />
      </View>
    );
  if (!unit)
    return (
      <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
        <Text>Unit not found</Text>
      </View>
    );

  const features = isArabic ? unit.featuresAr : unit.features;
  const paidPercent = 60;
  const specs = [
    {
      icon: "bed-outline" as const,
      label: t("bedrooms"),
      value: String(unit.bedrooms),
    },
    {
      icon: "water-outline" as const,
      label: t("bathrooms"),
      value: String(unit.bathrooms),
    },
    {
      icon: "resize-outline" as const,
      label: t("area"),
      value: `${unit.area} sqm`,
    },
    { icon: "layers-outline" as const, label: t("floor"), value: unit.floor },
    {
      icon: "home-outline" as const,
      label: t("building"),
      value: unit.building,
    },
    {
      icon: "calendar-outline" as const,
      label: t("completionDate"),
      value: unit.completionDate,
    },
  ];

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: colors.background,
        direction,
      }}
      testID="unit-detail-screen"
    >
      <ScreenHeader title={t("unitDetails")} />
      <ScrollView contentContainerStyle={{ paddingBottom: 100 }}>
        <View style={[styles.hero, { backgroundColor: colors.primary }]}>
          <Ionicons name="business" size={100} color={colors.accent + "15"} />
          <View
            style={{
              position: "absolute",
              top: 20,
              right: isArabic ? undefined : 20,
              left: isArabic ? 20 : undefined,
            }}
          >
            <StatusBadge
              status={unit.status}
              label={getUnitStatusLabel(unit.status, t)}
            />
          </View>
        </View>
        <View
          style={[
            styles.titleCard,
            { backgroundColor: colors.card, borderColor: colors.border },
          ]}
          testID="unit-title-card"
        >
          <Text
            style={{
              fontSize: 20,
              fontWeight: "700",
              color: colors.foreground,
              textAlign,
              writingDirection,
            }}
          >
            {unit.code}
          </Text>
          <Text
            style={{
              fontSize: 14,
              color: colors.mutedForeground,
              marginTop: 2,
              textAlign,
              writingDirection,
            }}
          >
            {isArabic ? unit.projectAr : unit.project}
          </Text>
          <Text
            style={{
              fontSize: 20,
              fontWeight: "700",
              color: colors.accent,
              marginTop: 8,
              textAlign,
              writingDirection,
            }}
          >
            EGP {unit.price.toLocaleString()}
          </Text>
          <Text
            style={{
              fontSize: 14,
              color: colors.mutedForeground,
              textAlign,
              writingDirection,
            }}
          >
            {getUnitTypeLabel(unit.type, t)}
          </Text>
        </View>
        <View
          style={[
            styles.tabs,
            { backgroundColor: colors.muted, flexDirection: rowDirection },
          ]}
        >
          {(["details", "floorplan"] as const).map((t2) => (
            <TouchableOpacity
              key={t2}
              testID={`tab-${t2}`}
              onPress={() => setTab(t2)}
              style={[
                styles.tab,
                tab === t2 && { backgroundColor: colors.card },
              ]}
            >
              <Text
                style={{
                  fontSize: 14,
                  fontWeight: "600",
                  color:
                    tab === t2 ? colors.foreground : colors.mutedForeground,
                  textAlign,
                  writingDirection,
                }}
              >
                {t2 === "details" ? t("unitDetails") : t("floorPlan")}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
        {tab === "details" ? (
          <View style={{ padding: 20, gap: 20 }}>
            <View style={[styles.specsGrid, { flexDirection: rowDirection }]}>
              {specs.map(({ icon, label, value }) => (
                <View
                  key={label}
                  style={[styles.specItem, { backgroundColor: colors.muted }]}
                >
                  <View
                    style={[styles.specIcon, { backgroundColor: colors.card }]}
                  >
                    <Ionicons name={icon} size={20} color={colors.primary} />
                  </View>
                  <Text
                    style={{
                      fontSize: 11,
                      color: colors.mutedForeground,
                      textAlign,
                      writingDirection,
                    }}
                  >
                    {label}
                  </Text>
                  <Text
                    style={{
                      fontSize: 13,
                      fontWeight: "700",
                      color: colors.foreground,
                      textAlign,
                      writingDirection,
                    }}
                  >
                    {value}
                  </Text>
                </View>
              ))}
            </View>
            <View>
              <Text
                style={{
                  fontSize: 18,
                  fontWeight: "700",
                  color: colors.foreground,
                  marginBottom: 12,
                  textAlign,
                  writingDirection,
                }}
              >
                {t("features")}
              </Text>
              {features.map((f) => (
                <View
                  key={f}
                  style={{
                    flexDirection: rowDirection,
                    alignItems: "center",
                    gap: 10,
                    marginBottom: 8,
                  }}
                >
                  <Ionicons
                    name="checkmark-circle"
                    size={20}
                    color={colors.success}
                  />
                  <Text
                    style={{
                      fontSize: 14,
                      color: colors.foreground,
                      textAlign,
                      writingDirection,
                    }}
                  >
                    {f}
                  </Text>
                </View>
              ))}
            </View>
            <View
              style={[
                styles.summaryCard,
                { backgroundColor: colors.card, borderColor: colors.border },
              ]}
              testID="payment-summary"
            >
              <Text
                style={{
                  fontSize: 18,
                  fontWeight: "700",
                  color: colors.foreground,
                  marginBottom: 16,
                  textAlign,
                  writingDirection,
                }}
              >
                {t("paymentSummary")}
              </Text>
              <View
                style={[styles.summaryRow, { flexDirection: rowDirection }]}
              >
                <Text
                  style={{ color: colors.mutedForeground, textAlign, writingDirection }}
                >
                  {t("totalPrice")}
                </Text>
                <Text
                  style={{
                    fontWeight: "700",
                    color: colors.foreground,
                    textAlign,
                    writingDirection,
                  }}
                >
                  EGP {unit.price.toLocaleString()}
                </Text>
              </View>
              <View
                style={[styles.summaryRow, { flexDirection: rowDirection }]}
              >
                <Text
                  style={{ color: colors.success, textAlign, writingDirection }}
                >
                  {t("paidAmount")} (60%)
                </Text>
                <Text
                  style={{
                    fontWeight: "700",
                    color: colors.success,
                    textAlign,
                    writingDirection,
                  }}
                >
                  EGP {(unit.price * 0.6).toLocaleString()}
                </Text>
              </View>
              <View
                style={[styles.summaryRow, { flexDirection: rowDirection }]}
              >
                <Text
                  style={{ color: colors.warning, textAlign, writingDirection }}
                >
                  {t("remaining")} (40%)
                </Text>
                <Text
                  style={{
                    fontWeight: "700",
                    color: colors.warning,
                    textAlign,
                    writingDirection,
                  }}
                >
                  EGP {(unit.price * 0.4).toLocaleString()}
                </Text>
              </View>
              <View
                style={[styles.progressBg, { backgroundColor: colors.muted }]}
              >
                <View
                  style={[
                    styles.progressFill,
                    {
                      backgroundColor: colors.success,
                      width: `${paidPercent}%`,
                    },
                  ]}
                />
              </View>
            </View>
          </View>
        ) : (
          <View style={{ padding: 20 }}>
            <View
              style={[
                styles.floorPlan,
                { backgroundColor: colors.muted, borderColor: colors.border },
              ]}
            >
              <Text
                style={{
                  color: colors.mutedForeground,
                  textAlign: "center",
                  fontSize: 14,
                }}
              >
                [Floor Plan Placeholder]
              </Text>
            </View>
          </View>
        )}
      </ScrollView>
    </View>
  );
}
const styles = StyleSheet.create({
  hero: { height: 200, alignItems: "center", justifyContent: "center" },
  titleCard: {
    marginHorizontal: 20,
    marginTop: -56,
    borderRadius: 24,
    padding: 20,
    borderWidth: 1,
    zIndex: 1,
  },
  tabs: {
    flexDirection: "row",
    marginHorizontal: 20,
    marginTop: 20,
    borderRadius: 16,
    padding: 6,
  },
  tab: { flex: 1, paddingVertical: 10, borderRadius: 12, alignItems: "center" },
  specsGrid: { flexDirection: "row", flexWrap: "wrap", gap: 12 },
  specItem: {
    width: "31%",
    borderRadius: 16,
    padding: 16,
    alignItems: "center",
    gap: 4,
  },
  specIcon: {
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 4,
  },
  summaryCard: { borderRadius: 24, padding: 20, borderWidth: 1, gap: 12 },
  summaryRow: { flexDirection: "row", justifyContent: "space-between" },
  progressBg: { height: 12, borderRadius: 6, marginTop: 8, overflow: "hidden" },
  progressFill: { height: "100%", borderRadius: 6 },
  floorPlan: {
    height: 200,
    borderRadius: 16,
    borderWidth: 1,
    alignItems: "center",
    justifyContent: "center",
  },
});



