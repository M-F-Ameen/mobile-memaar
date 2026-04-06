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
import { getContractTypeLabel, getContractStatusLabel } from "@/utils/labels";
import type { Contract } from "@/types";
import type { RootNavigationProp } from "@/navigation/types";

export default function ContractsScreen() {
  const { t, isRTL } = useLanguage();
  const { colors } = useTheme();
  const nav = useNavigation<RootNavigationProp>();
  const [contracts, setContracts] = useState<Contract[]>([]);

  useEffect(() => {
    api.getContracts().then(setContracts);
  }, []);

  return (
    <View
      style={{ flex: 1, backgroundColor: colors.background }}
      testID="contracts-screen"
    >
      <ScreenHeader title={t("myContracts")} />
      <ScrollView
        contentContainerStyle={{ padding: 20, gap: 16, paddingBottom: 100 }}
      >
        {contracts.map((c) => (
          <TouchableOpacity
            key={c.id}
            testID={`contract-item-${c.id}`}
            onPress={() => nav.navigate("ContractDetail", { id: c.id })}
            style={[
              styles.card,
              { backgroundColor: colors.card, borderColor: colors.border },
            ]}
          >
            <View
              style={[styles.icon, { backgroundColor: colors.primary + "15" }]}
            >
              <Ionicons
                name="document-text-outline"
                size={24}
                color={colors.primaryForeground}
              />
            </View>
            <View style={{ flex: 1 }}>
              <Text
                style={{
                  fontSize: 15,
                  fontWeight: "700",
                  color: colors.foreground,
                }}
              >
                {c.number}
              </Text>
              <Text
                style={{
                  fontSize: 13,
                  color: colors.mutedForeground,
                  marginTop: 2,
                }}
              >
                {getContractTypeLabel(c.type, t)} · {t("unit")}: {c.unit}
              </Text>
              <Text
                style={{
                  fontSize: 15,
                  fontWeight: "700",
                  color: colors.accent,
                  marginTop: 4,
                }}
              >
                EGP {c.value.toLocaleString()}
              </Text>
            </View>
            <View style={{ alignItems: "flex-end", gap: 8 }}>
              <StatusBadge
                status={c.status}
                label={getContractStatusLabel(c.status, t)}
              />
              <Ionicons
                name={isRTL ? "chevron-back" : "chevron-forward"}
                size={20}
                color={colors.mutedForeground}
              />
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>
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
