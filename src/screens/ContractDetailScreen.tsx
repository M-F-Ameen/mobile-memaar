import React, { useState, useEffect } from "react";
import { View, Text, ScrollView, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRoute } from "@react-navigation/native";
import { useLanguage } from "@/context/LanguageContext";
import { useTheme } from "@/context/ThemeContext";
import { api } from "@/services/api";
import ScreenHeader from "@/components/ScreenHeader";
import StatusBadge from "@/components/StatusBadge";
import {
  getContractStatusLabel,
  getInstallmentStatusLabel,
} from "@/utils/labels";
import { useLayoutDefaults } from "@/utils/layoutDefaults";
import type { Contract, Installment } from "@/types";
import type { RootStackScreenProps } from "@/navigation/types";

export default function ContractDetailScreen() {
  const route = useRoute<RootStackScreenProps<"ContractDetail">["route"]>();
  const { t } = useLanguage();
  const { colors } = useTheme();
  const [contract, setContract] = useState<Contract | undefined>();
  const [installs, setInstalls] = useState<Installment[]>([]);
  const [terms, setTerms] = useState<string[]>([]);
  const { direction, isArabic, rowDirection, textAlign, writingDirection, alignStart } =
    useLayoutDefaults();

  useEffect(() => {
    api.getContractById(route.params.id).then((c) => {
      setContract(c);
      if (c) {
        api.getInstallmentsByContract(c.number).then(setInstalls);
        setTerms(api.getContractTerms(isArabic ? "ar" : "en"));
      }
    });
  }, [route.params.id, isArabic]);

  if (!contract)
    return (
      <View
        style={{
          flex: 1,
          backgroundColor: colors.background,
          direction,
        }}
      >
        <ScreenHeader title={t("contractDetails")} />
      </View>
    );

  const paidCount = installs.filter((i) => i.status === "paid").length;
  const paidPercent = Math.round((paidCount / (installs.length || 1)) * 100);

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: colors.background,
        direction,
      }}
      testID="contract-detail-screen"
    >
      <ScreenHeader title={t("contractDetails")} />
      <ScrollView
        contentContainerStyle={{ padding: 20, gap: 20, paddingBottom: 100 }}
      >
        <View
          style={[
            styles.card,
            { backgroundColor: colors.card, borderColor: colors.border },
          ]}
          testID="contract-summary"
        >
          <View
            style={{
              flexDirection: rowDirection,
              justifyContent: "space-between",
              marginBottom: 16,
            }}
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
              {contract.number}
            </Text>
            <StatusBadge
              status={contract.status}
              label={getContractStatusLabel(contract.status, t)}
            />
          </View>
          <View style={[styles.row, { flexDirection: rowDirection }]}>
            <Text
              style={{ color: colors.mutedForeground, textAlign, writingDirection }}
            >
              {t("unit")}
            </Text>
            <Text
              style={{
                fontWeight: "600",
                color: colors.foreground,
                textAlign,
                writingDirection,
              }}
            >
              {contract.unit}
            </Text>
          </View>
          <View style={[styles.row, { flexDirection: rowDirection }]}>
            <Text
              style={{ color: colors.mutedForeground, textAlign, writingDirection }}
            >
              {t("totalPrice")}
            </Text>
            <Text
              style={{
                fontWeight: "700",
                color: colors.accent,
                textAlign,
                writingDirection,
              }}
            >
              EGP {contract.value.toLocaleString()}
            </Text>
          </View>
          <View style={{ marginTop: 16 }}>
            <View
              style={[
                styles.row,
                { marginBottom: 6, flexDirection: rowDirection },
              ]}
            >
              <Text
                style={{
                  fontSize: 12,
                  color: colors.mutedForeground,
                  textAlign,
                  writingDirection,
                }}
              >
                {t("paymentProgress")}
              </Text>
              <Text
                style={{
                  fontSize: 12,
                  fontWeight: "600",
                  color: colors.foreground,
                  textAlign,
                  writingDirection,
                }}
              >
                {paidPercent}%
              </Text>
            </View>
            <View
              style={[styles.progressBg, { backgroundColor: colors.muted }]}
            >
              <View
                style={[
                  styles.progressFill,
                  { backgroundColor: colors.success, width: `${paidPercent}%` },
                ]}
              />
            </View>
          </View>
        </View>
        <View
          style={[
            styles.card,
            { backgroundColor: colors.card, borderColor: colors.border },
          ]}
          testID="contract-terms"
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
            {t("contractTerms")}
          </Text>
          {terms.map((term, i) => (
            <View
              key={i}
              style={{
                flexDirection: rowDirection,
                alignItems: "flex-start",
                gap: 10,
                marginBottom: 10,
              }}
            >
              <Ionicons
                name="checkmark-circle"
                size={18}
                color={colors.success}
                style={{ marginTop: 2 }}
              />
              <Text
                style={{
                  fontSize: 14,
                  color: colors.foreground,
                  flex: 1,
                  textAlign,
                  writingDirection,
                }}
              >
                {term}
              </Text>
            </View>
          ))}
        </View>
        {installs.length > 0 && (
          <View
            style={[
              styles.card,
              { backgroundColor: colors.card, borderColor: colors.border },
            ]}
            testID="installment-schedule"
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
              {t("installmentSchedule")}
            </Text>
            {installs.map((inst) => (
              <View
                key={inst.id}
                style={[
                  styles.instRow,
                  {
                    borderBottomColor: colors.border,
                    flexDirection: rowDirection,
                  },
                ]}
              >
                <View style={{ alignItems: alignStart }}>
                  <Text
                    style={{
                      fontSize: 14,
                      fontWeight: "600",
                      color: colors.foreground,
                      textAlign,
                      writingDirection,
                    }}
                  >
                    #{inst.number} — EGP {inst.amount.toLocaleString()}
                  </Text>
                  <Text
                    style={{
                      fontSize: 12,
                      color: colors.mutedForeground,
                      marginTop: 2,
                      textAlign,
                      writingDirection,
                    }}
                  >
                    {inst.due}
                  </Text>
                </View>
                <StatusBadge
                  status={inst.status}
                  label={getInstallmentStatusLabel(inst.status, t)}
                />
              </View>
            ))}
          </View>
        )}
      </ScrollView>
    </View>
  );
}
const styles = StyleSheet.create({
  card: { borderRadius: 24, padding: 20, borderWidth: 1 },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 8,
  },
  progressBg: { height: 12, borderRadius: 6, overflow: "hidden" },
  progressFill: { height: "100%", borderRadius: 6 },
  instRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 12,
    borderBottomWidth: 1,
  },
});



