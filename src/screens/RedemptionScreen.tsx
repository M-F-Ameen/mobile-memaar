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
import { useLanguage } from "@/context/LanguageContext";
import { useTheme } from "@/context/ThemeContext";
import { api } from "@/services/api";
import ScreenHeader from "@/components/ScreenHeader";
import { useLayoutDefaults } from "@/utils/layoutDefaults";
import type { User } from "@/types";

export default function RedemptionScreen() {
  const { t } = useLanguage();
  const { colors } = useTheme();
  const [user, setUser] = useState<User | null>(null);
  const { direction, isArabic, rowDirection, textAlign, writingDirection, alignStart } =
    useLayoutDefaults();

  useEffect(() => {
    api.getUser().then(setUser);
  }, []);

  const options = [
    {
      icon: "card-outline" as const,
      title: t("installmentDiscount"),
      desc: t("installmentDiscountDesc"),
      cost: 5000,
    },
    {
      icon: "home-outline" as const,
      title: t("newUnitDiscount"),
      desc: t("newUnitDiscountDesc"),
      cost: 10000,
    },
    {
      icon: "color-palette-outline" as const,
      title: t("finishingUpgrade"),
      desc: t("finishingUpgradeDesc"),
      cost: 8000,
    },
    {
      icon: "gift-outline" as const,
      title: t("serviceVoucher"),
      desc: t("serviceVoucherDesc"),
      cost: 3000,
    },
  ];

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: colors.background,
        direction,
      }}
      testID="redemption-screen"
    >
      <ScreenHeader title={t("redeemPoints")} />
      <ScrollView
        contentContainerStyle={{ padding: 20, gap: 20, paddingBottom: 100 }}
      >
        <View
          style={[
            styles.balanceCard,
            {
              backgroundColor: colors.card,
              borderColor: colors.border,
              flexDirection: rowDirection,
            },
          ]}
          testID="redemption-balance"
        >
          <View
            style={[styles.balIcon, { backgroundColor: colors.primary + "15" }]}
          >
            <Ionicons
              name="gift-outline"
              size={24}
              color={colors.primaryForeground}
            />
          </View>
          <View style={{ alignItems: alignStart }}>
            <Text
              style={{
                fontSize: 13,
                color: colors.mutedForeground,
                textAlign,
                writingDirection,
              }}
            >
              {t("availableBalance")}
            </Text>
            <Text
              style={{
                fontSize: 22,
                fontWeight: "700",
                color: colors.primary,
                textAlign,
                writingDirection,
              }}
            >
              {(user?.points ?? 0).toLocaleString()} {t("pts")}
            </Text>
          </View>
        </View>
        {options.map(({ icon, title, desc, cost }, i) => (
          <View
            key={i}
            testID={`redemption-option-${i}`}
            style={[
              styles.optionCard,
              { backgroundColor: colors.card, borderColor: colors.border },
            ]}
          >
            <View style={{ flexDirection: rowDirection, gap: 16 }}>
              <View
                style={[
                  styles.balIcon,
                  { backgroundColor: colors.primary + "15" },
                ]}
              >
                <Ionicons
                  name={icon}
                  size={24}
                  color={colors.primaryForeground}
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
                    fontSize: 15,
                    fontWeight: "700",
                    color: colors.foreground,
                    textAlign,
                    writingDirection,
                  }}
                >
                  {title}
                </Text>
                <Text
                  style={{
                    fontSize: 13,
                    color: colors.mutedForeground,
                    marginTop: 4,
                    textAlign,
                    writingDirection,
                  }}
                >
                  {desc}
                </Text>
                <Text
                  style={{
                    fontSize: 15,
                    fontWeight: "700",
                    color: colors.accent,
                    marginTop: 8,
                    textAlign,
                    writingDirection,
                  }}
                >
                  {cost.toLocaleString()} {t("pts")}
                </Text>
              </View>
            </View>
            <TouchableOpacity
              testID={`redeem-button-${i}`}
              onPress={() => Alert.alert(t("redeemSuccess"))}
              style={[styles.redeemBtn, { backgroundColor: colors.primary }]}
            >
              <Text
                style={{
                  fontSize: 15,
                  fontWeight: "700",
                  color: colors.primaryForeground,
                  textAlign,
                  writingDirection,
                }}
              >
                {t("redeem")}
              </Text>
            </TouchableOpacity>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}
const styles = StyleSheet.create({
  balanceCard: {
    flexDirection: "row",
    alignItems: "center",
    gap: 16,
    borderRadius: 24,
    padding: 20,
    borderWidth: 1,
  },
  balIcon: {
    width: 56,
    height: 56,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
  },
  optionCard: { borderRadius: 24, padding: 20, borderWidth: 1, gap: 16 },
  redeemBtn: { paddingVertical: 14, borderRadius: 16, alignItems: "center" },
});



