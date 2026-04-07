import React from "react";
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
import ScreenHeader from "@/components/ScreenHeader";

export default function OffersScreen() {
  const { t, isRTL } = useLanguage();
  const { colors } = useTheme();
  const nav = useNavigation<any>();

  // RTL/LTR layout helpers
  const rowDirection = isRTL ? "row-reverse" : "row";
  const textAlign = isRTL ? "right" : "left";
  const alignStart = isRTL ? "flex-end" : "flex-start";

  const offers = [
    {
      id: "1",
      icon: "flash-outline" as const,
      title: t("earlyPaymentBonus"),
      desc: t("earlyPaymentDesc"),
      badge: t("payment"),
      bg: colors.primary,
      textColor: colors.primaryForeground,
      discount: "2x",
      end: "Feb 28",
    },
    {
      id: "2",
      icon: "people-outline" as const,
      title: t("referralDoublePoints"),
      desc: t("referralDoubleDesc"),
      badge: t("referral"),
      bg: "#d97706",
      textColor: "#fff",
      discount: "2x",
      end: "Feb 28",
    },
    {
      id: "3",
      icon: "star-outline" as const,
      title: t("ramadanSpecial"),
      desc: t("ramadanDesc"),
      badge: t("campaign"),
      bg: "#059669",
      textColor: "#fff",
      discount: "15%",
      end: "Mar 31",
    },
  ];

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: colors.background,
        direction: isRTL ? "rtl" : "ltr",
      }}
      testID="offers-screen"
    >
      <ScreenHeader title={t("offersAndCampaigns")} showBack={false} />
      <ScrollView
        contentContainerStyle={{
          padding: 20,
          gap: 20,
          paddingBottom: 100,
          direction: isRTL ? "rtl" : "ltr",
        }}
      >
        {offers.map((offer) => (
          <TouchableOpacity
            key={offer.id}
            onPress={() => nav.navigate("OfferDetail", { id: offer.id })}
            style={[
              styles.card,
              {
                backgroundColor: offer.bg,
                direction: isRTL ? "rtl" : "ltr",
              },
            ]}
          >
            <View
              style={{
                position: "absolute",
                top: 16,
                right: isRTL ? 16 : undefined,
                left: isRTL ? undefined : 16,
              }}
            >
              <View
                style={[
                  styles.discountBadge,
                  { backgroundColor: offer.textColor + "25" },
                ]}
              >
                <Text
                  style={{
                    fontSize: 16,
                    fontWeight: "700",
                    color: offer.textColor,
                    textAlign: "center",
                  }}
                >
                  {offer.discount}
                </Text>
              </View>
            </View>
            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 10,
                marginBottom: 12,
                direction: isRTL ? "rtl" : "ltr",
              }}
            >
              <View
                style={[
                  styles.icon,
                  { backgroundColor: offer.textColor + "18" },
                ]}
              >
                  <Ionicons name={offer.icon} size={24} color={offer.textColor} />
                </View>
              <View
                style={[
                  styles.badge,
                  {
                    backgroundColor: offer.textColor + "18",
                    marginLeft: "auto",
                  },
                ]}
              >
                <Text
                  style={{
                    fontSize: 11,
                    fontWeight: "600",
                    color: offer.textColor,
                    textAlign: "center",
                  }}
                >
                  {offer.badge}
                </Text>
              </View>
            </View>
            <Text
              style={{
                fontSize: 20,
                fontWeight: "700",
                color: offer.textColor,
                textAlign,
                paddingRight: isRTL ? 0 : 60,
                paddingLeft: isRTL ? 60 : 0,
                writingDirection: isRTL ? "rtl" : "ltr",
              }}
            >
              {offer.title}
            </Text>
            <Text
              style={{
                fontSize: 13,
                color: offer.textColor + "aa",
                marginTop: 8,
                lineHeight: 20,
                textAlign,
                writingDirection: isRTL ? "rtl" : "ltr",
              }}
            >
              {offer.desc}
            </Text>
            <View
              style={{
                flexDirection: rowDirection,
                justifyContent: "space-between",
                alignItems: "center",
                marginTop: 16,
                direction: isRTL ? "rtl" : "ltr",
              }}
            >
              <View
                style={{
                  flexDirection: rowDirection,
                  alignItems: "center",
                  gap: 6,
                  direction: isRTL ? "rtl" : "ltr",
                }}
              >
                <Ionicons
                  name="time-outline"
                  size={14}
                  color={offer.textColor + "99"}
                />
                <Text
                  style={{
                    fontSize: 12,
                    color: offer.textColor + "99",
                    textAlign,
                    writingDirection: isRTL ? "rtl" : "ltr",
                  }}
                >
                  {isRTL ? `ينتهي ${offer.end}` : `Ends ${offer.end}`}
                </Text>
              </View>
              <View
                style={{
                  flexDirection: rowDirection,
                  alignItems: "center",
                  gap: 4,
                  direction: isRTL ? "rtl" : "ltr",
                }}
              >
                <Text
                  style={{
                    fontSize: 13,
                    fontWeight: "600",
                    color: offer.textColor,
                    textAlign,
                    writingDirection: isRTL ? "rtl" : "ltr",
                  }}
                >
                  {isRTL ? "التفاصيل" : "Details"}
                </Text>
                <Ionicons
                  name={isRTL ? "arrow-back" : "arrow-forward"}
                  size={14}
                  color={offer.textColor}
                />
              </View>
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { borderRadius: 24, padding: 24, overflow: "hidden" },
  icon: {
    width: 48,
    height: 48,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
  },
  badge: { paddingHorizontal: 12, paddingVertical: 4, borderRadius: 20 },
  discountBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
  },
});
