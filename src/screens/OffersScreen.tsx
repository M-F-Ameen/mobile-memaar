import React, { useEffect, useRef } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Animated,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { useLanguage } from "@/context/LanguageContext";
import { useTheme } from "@/context/ThemeContext";
import ScreenHeader from "@/components/ScreenHeader";
import IconActionButton from "@/components/IconActionButton";

export default function OffersScreen() {
  const { t, isRTL } = useLanguage();
  const { colors } = useTheme();
  const nav = useNavigation<any>();
  const clockRotation = useRef(new Animated.Value(0)).current;

  // RTL/LTR layout helpers
  const textAlign = isRTL ? "right" : "left";
  const rowDirection = isRTL ? "row-reverse" : "row";

  useEffect(() => {
    const rotationLoop = Animated.loop(
      Animated.timing(clockRotation, {
        toValue: 1,
        duration: 2200,
        useNativeDriver: true,
      })
    );

    rotationLoop.start();

    return () => {
      rotationLoop.stop();
      clockRotation.setValue(0);
    };
  }, [clockRotation]);

  const clockSpin = clockRotation.interpolate({
    inputRange: [0, 1],
    outputRange: ["0deg", "360deg"],
  });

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
      <ScreenHeader
        title={t("offersAndCampaigns")}
        showBack={false}
        rightAction={
          <IconActionButton
            icon="notifications-outline"
            onPress={() => nav.navigate("Notifications")}
            iconColor={colors.foreground}
            boxed={false}
            testID="offers-notifications-button"
            badgeCount={3}
            badgeBackgroundColor="#d71920"
            badgeTextColor="#fff"
            badgeAlign={isRTL ? "left" : "right"}
          />
        }
      />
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
              pointerEvents="none"
              style={[
                styles.cardHighlight,
                { backgroundColor: offer.textColor + "16" },
              ]}
            />
            <View
              pointerEvents="none"
              style={[
                styles.cardSheen,
                { backgroundColor: offer.textColor + "10" },
              ]}
            />
            <View
              pointerEvents="none"
              style={[
                styles.cardEdgeShadow,
                { backgroundColor: "rgba(0,0,0,0.12)" },
              ]}
            />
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
                style={{
                  flexDirection: rowDirection,
                  alignItems: "center",
                  gap: 10,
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
                <Animated.View
                  style={{
                    transform: [{ rotate: clockSpin }],
                  }}
                >
                  <Ionicons
                    name="time-outline"
                    size={22}
                    color={offer.textColor + "99"}
                  />
                </Animated.View>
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
  card: {
    borderRadius: 28,
    padding: 24,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.18)",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 18 },
    shadowOpacity: 0.22,
    shadowRadius: 24,
    elevation: 10,
  },
  cardHighlight: {
    position: "absolute",
    top: 0,
    left: 14,
    right: 14,
    height: 12,
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
  },
  cardSheen: {
    position: "absolute",
    top: -36,
    right: -18,
    width: 170,
    height: 120,
    borderRadius: 999,
    transform: [{ rotate: "-14deg" }],
  },
  cardEdgeShadow: {
    position: "absolute",
    left: 18,
    right: 18,
    bottom: 0,
    height: 16,
    borderBottomLeftRadius: 28,
    borderBottomRightRadius: 28,
  },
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
