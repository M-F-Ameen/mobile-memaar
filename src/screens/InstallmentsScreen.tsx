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
import { getInstallmentStatusLabel } from "@/utils/labels";
import { useLayoutDefaults } from "@/utils/layoutDefaults";
import type { Installment } from "@/types";
import type { RootNavigationProp } from "@/navigation/types";

export default function InstallmentsScreen() {
  const { t } = useLanguage();
  const { colors } = useTheme();
  const nav = useNavigation<RootNavigationProp>();
  const [loading, setLoading] = useState(true);
  const [installments, setInstallments] = useState<Installment[]>([]);
  const [filter, setFilter] = useState("all");
  const { direction, isArabic, rowDirection, textAlign, writingDirection, alignStart } =
    useLayoutDefaults();

  useEffect(() => {
    api.getInstallments().then((data) => {
      setInstallments(data);
      setLoading(false);
    });
  }, []);

  const filters = ["all", "due", "paid", "overdue", "upcoming"];
  const filterLabels: Record<string, string> = {
    all: t("allNotifications"),
    due: t("due"),
    paid: t("paid"),
    overdue: t("overdue"),
    upcoming: t("upcoming"),
  };
  const filtered =
    filter === "all"
      ? installments
      : installments.filter((i) => i.status === filter);

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: colors.background,
        direction,
      }}
      testID="installments-screen"
    >
      <ScreenHeader title={t("installments")} />
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={{ maxHeight: 48, marginBottom: 8 }}
        contentContainerStyle={{
          paddingHorizontal: 20,
          gap: 8,
          alignItems: "center",
          flexDirection: rowDirection,
        }}
      >
        {filters.map((f) => (
          <TouchableOpacity
            key={f}
            onPress={() => setFilter(f)}
            style={[
              styles.chip,
              { backgroundColor: filter === f ? colors.primary : colors.muted },
            ]}
          >
            <Text
              style={{
                fontSize: 13,
                fontWeight: "600",
                color:
                  filter === f
                    ? colors.primaryForeground
                    : colors.mutedForeground,
                textAlign,
                writingDirection,
              }}
            >
              {filterLabels[f]}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
      {loading ? (
        <SkeletonList />
      ) : (
        <ScrollView
          contentContainerStyle={{ padding: 20, gap: 16, paddingBottom: 100 }}
        >
          {filtered.length === 0 ? (
            <View
              style={{ alignItems: "center", paddingTop: 60 }}
              testID="empty-state"
            >
              <Ionicons
                name="card-outline"
                size={64}
                color={colors.mutedForeground + "40"}
              />
              <Text
                style={{
                  fontSize: 15,
                  color: colors.mutedForeground,
                  marginTop: 16,
                  textAlign,
                  writingDirection,
                }}
              >
                {t("noResults")}
              </Text>
            </View>
          ) : (
            filtered.map((inst) => (
              <TouchableOpacity
                key={inst.id}
                testID={`installment-item-${inst.id}`}
                onPress={() =>
                  nav.navigate("InstallmentDetail", { id: inst.id })
                }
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
                    { backgroundColor: colors.accent + "15" },
                  ]}
                >
                  <Ionicons
                    name="card-outline"
                    size={24}
                    color={colors.accent}
                  />
                </View>
                <View
                  style={{
                    flex: 1,
                    alignItems: alignStart,
                  }}
                >
                  <Text
                    style={{
                      fontSize: 17,
                      fontWeight: "700",
                      color: colors.foreground,
                      textAlign,
                      writingDirection,
                    }}
                  >
                    EGP {inst.amount.toLocaleString()}
                  </Text>
                  <Text
                    style={{
                      fontSize: 13,
                      color: colors.mutedForeground,
                      marginTop: 2,
                      textAlign,
                      writingDirection,
                    }}
                  >
                    {t("due")}: {inst.due}
                  </Text>
                  <Text
                    style={{
                      fontSize: 12,
                      color: colors.mutedForeground,
                      textAlign,
                      writingDirection,
                    }}
                  >
                    {inst.unit} · #{inst.number}/{inst.total}
                  </Text>
                </View>
                <StatusBadge
                  status={inst.status}
                  label={getInstallmentStatusLabel(inst.status, t)}
                />
              </TouchableOpacity>
            ))
          )}
        </ScrollView>
      )}
    </View>
  );
}
const styles = StyleSheet.create({
  chip: { paddingHorizontal: 16, paddingVertical: 8, borderRadius: 20 },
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



