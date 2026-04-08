import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRoute } from "@react-navigation/native";
import { useLanguage } from "@/context/LanguageContext";
import { useTheme } from "@/context/ThemeContext";
import { api } from "@/services/api";
import ScreenHeader from "@/components/ScreenHeader";
import StatusBadge from "@/components/StatusBadge";
import ConfirmDialog from "@/components/ConfirmDialog";
import { getInstallmentStatusLabel } from "@/utils/labels";
import { useLayoutDefaults } from "@/utils/layoutDefaults";
import type { Installment } from "@/types";
import type { RootStackScreenProps } from "@/navigation/types";

export default function InstallmentDetailScreen() {
  const route = useRoute<RootStackScreenProps<"InstallmentDetail">["route"]>();
  const { t } = useLanguage();
  const { colors } = useTheme();
  const [showConfirm, setShowConfirm] = useState(false);
  const [inst, setInst] = useState<Installment | undefined>();
  const [loading, setLoading] = useState(true);
  const { direction, isArabic, rowDirection, textAlign, writingDirection, alignStart } =
    useLayoutDefaults();

  useEffect(() => {
    api.getInstallmentById(route.params.id).then((data) => {
      setInst(data);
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
        <ScreenHeader title={t("installmentDetails")} />
      </View>
    );
  if (!inst)
    return (
      <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
        <Text>Not found</Text>
      </View>
    );

  const details = [
    { icon: "calendar-outline" as const, label: t("dueDate"), value: inst.due },
    { icon: "business-outline" as const, label: t("unit"), value: inst.unit },
    {
      icon: "document-text-outline" as const,
      label: t("contracts"),
      value: inst.contract,
    },
    {
      icon: "card-outline" as const,
      label: t("paymentMethodLabel"),
      value: inst.paymentMethod || "—",
    },
  ];

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: colors.background,
        direction,
      }}
      testID="installment-detail-screen"
    >
      <ScreenHeader title={t("installmentDetails")} />
      <ScrollView
        contentContainerStyle={{ padding: 20, gap: 20, paddingBottom: 100 }}
      >
        <View
          style={[styles.hero, { backgroundColor: colors.primary }]}
          testID="installment-amount-hero"
        >
          <Text
            style={{
              fontSize: 40,
              fontWeight: "700",
              color: colors.primaryForeground,
              textAlign,
              writingDirection,
            }}
          >
            EGP {inst.amount.toLocaleString()}
          </Text>
          <View
            style={{
              flexDirection: rowDirection,
              alignItems: "center",
              gap: 12,
              marginTop: 12,
            }}
          >
            <StatusBadge
              status={inst.status}
              label={getInstallmentStatusLabel(inst.status, t)}
            />
            <Text
              style={{
                fontSize: 14,
                color: colors.primaryForeground + "99",
                textAlign,
                writingDirection,
              }}
            >
              #{inst.number}/{inst.total}
            </Text>
          </View>
        </View>
        <View
          style={[styles.detailGrid, { flexDirection: rowDirection }]}
          testID="installment-details-grid"
        >
          {details.map(({ icon, label, value }) => (
            <View
              key={label}
              style={[
                styles.detailCard,
                { backgroundColor: colors.card, borderColor: colors.border },
              ]}
            >
              <View
                style={[
                  styles.detailIcon,
                  { backgroundColor: colors.primary + "15" },
                ]}
              >
                <Ionicons
                  name={icon}
                  size={24}
                  color={colors.primaryForeground}
                />
              </View>
              <Text
                style={{
                  fontSize: 12,
                  color: colors.mutedForeground,
                  textAlign,
                  writingDirection,
                }}
              >
                {label}
              </Text>
              <Text
                style={{
                  fontSize: 15,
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
        {inst.status === "paid" && (
          <View
            style={[
              styles.banner,
              {
                backgroundColor: colors.success + "15",
                borderColor: colors.success + "30",
                flexDirection: rowDirection,
              },
            ]}
            testID="paid-banner"
          >
            <View
              style={[
                styles.bannerIcon,
                { backgroundColor: colors.success + "25" },
              ]}
            >
              <Ionicons
                name="checkmark-circle"
                size={24}
                color={colors.success}
              />
            </View>
            <View style={{ alignItems: alignStart }}>
              <Text
                style={{
                  fontSize: 15,
                  fontWeight: "700",
                  color: colors.success,
                  textAlign,
                  writingDirection,
                }}
              >
                {t("paidOn")}
              </Text>
              <Text
                style={{
                  fontSize: 13,
                  color: colors.success + "cc",
                  textAlign,
                  writingDirection,
                }}
              >
                {inst.paidDate}
              </Text>
            </View>
          </View>
        )}
        {inst.status === "overdue" && (
          <View
            style={[
              styles.banner,
              {
                backgroundColor: colors.destructive + "15",
                borderColor: colors.destructive + "30",
                flexDirection: rowDirection,
              },
            ]}
            testID="overdue-banner"
          >
            <View
              style={[
                styles.bannerIcon,
                { backgroundColor: colors.destructive + "25" },
              ]}
            >
              <Ionicons
                name="alert-circle"
                size={24}
                color={colors.destructive}
              />
            </View>
            <View style={{ alignItems: alignStart }}>
              <Text
                style={{
                  fontSize: 15,
                  fontWeight: "700",
                  color: colors.destructive,
                  textAlign,
                  writingDirection,
                }}
              >
                {t("overdueWarning")}
              </Text>
              <Text
                style={{
                  fontSize: 13,
                  color: colors.destructive + "cc",
                  textAlign,
                  writingDirection,
                }}
              >
                {t("overdueWarningDesc")}
              </Text>
            </View>
          </View>
        )}
        {(inst.status === "due" || inst.status === "overdue") && (
          <TouchableOpacity
            testID="pay-now-button"
            onPress={() => setShowConfirm(true)}
            style={[styles.payBtn, { backgroundColor: colors.primary }]}
          >
            <Text
              style={{
                fontSize: 16,
                fontWeight: "700",
                color: colors.accent,
                textAlign,
                writingDirection,
              }}
            >
              {t("payNow")}
            </Text>
          </TouchableOpacity>
        )}
      </ScrollView>
      <ConfirmDialog
        visible={showConfirm}
        title={t("confirmPayment")}
        message={`EGP ${inst.amount.toLocaleString()}`}
        confirmLabel={t("confirm")}
        cancelLabel={t("cancel")}
        onConfirm={() => {
          setShowConfirm(false);
          Alert.alert(t("paymentSuccess"));
        }}
        onCancel={() => setShowConfirm(false)}
      />
    </View>
  );
}
const styles = StyleSheet.create({
  hero: { borderRadius: 24, padding: 32, alignItems: "center" },
  detailGrid: { flexDirection: "row", flexWrap: "wrap", gap: 16 },
  detailCard: {
    width: "47%",
    borderRadius: 24,
    padding: 20,
    borderWidth: 1,
    gap: 4,
  },
  detailIcon: {
    width: 48,
    height: 48,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 8,
  },
  banner: {
    borderRadius: 24,
    padding: 20,
    flexDirection: "row",
    alignItems: "center",
    gap: 16,
    borderWidth: 1,
  },
  bannerIcon: {
    width: 48,
    height: 48,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
  },
  payBtn: { paddingVertical: 16, borderRadius: 24, alignItems: "center" },
});



