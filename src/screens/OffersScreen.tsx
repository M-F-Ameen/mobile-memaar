import React, { useEffect, useRef } from "react";
import {
  Animated,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import IconActionButton from "@/components/IconActionButton";
import ScreenHeader from "@/components/ScreenHeader";
import { useLanguage } from "@/context/LanguageContext";
import { useTheme } from "@/context/ThemeContext";

type OfferDefinition = {
  id: string;
  icon: keyof typeof Ionicons.glyphMap;
  title: string;
  description: string;
  badge: string;
  backgroundColor: string;
  textColor: string;
  discount: string;
  endLabel: string;
};

type OfferCardProps = {
  offer: OfferDefinition;
  isRTL: boolean;
  clockSpin: Animated.AnimatedInterpolation<string | number>;
  onPress: () => void;
};

const NOTIFICATION_BADGE_COUNT = 3;
const CLOCK_ROTATION_DURATION_MS = 2200;

function OfferCard({ offer, isRTL, clockSpin, onPress }: OfferCardProps) {
  const rowDirection = isRTL ? "row-reverse" : "row";
  const textAlign = isRTL ? "right" : "left";

  return (
    <TouchableOpacity
      onPress={onPress}
      style={[
        styles.card,
        {
          backgroundColor: offer.backgroundColor,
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
        style={[styles.cardSheen, { backgroundColor: offer.textColor + "10" }]}
      />
      <View
        pointerEvents="none"
        style={[styles.cardEdgeShadow, { backgroundColor: "rgba(0,0,0,0.12)" }]}
      />

      <View
        style={[
          styles.cardHeaderRow,
          { direction: isRTL ? "rtl" : "ltr" },
        ]}
      >
        <View style={[styles.cardHeaderStart, { flexDirection: rowDirection }]}>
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
            <Text style={[styles.discountText, { color: offer.textColor }]}>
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
          <Text style={[styles.badgeText, { color: offer.textColor }]}>
            {offer.badge}
          </Text>
        </View>
      </View>

      <Text
        style={[
          styles.offerTitle,
          {
            color: offer.textColor,
            textAlign,
            writingDirection: isRTL ? "rtl" : "ltr",
          },
        ]}
      >
        {offer.title}
      </Text>

      <Text
        style={[
          styles.offerDescription,
          {
            color: offer.textColor + "d6",
            textAlign,
            writingDirection: isRTL ? "rtl" : "ltr",
          },
        ]}
      >
        {offer.description}
      </Text>

      <View
        style={[
          styles.cardFooterRow,
          {
            flexDirection: rowDirection,
            direction: isRTL ? "rtl" : "ltr",
          },
        ]}
      >
        <View style={[styles.offerMetaRow, { flexDirection: rowDirection }]}>
          <Animated.View style={{ transform: [{ rotate: clockSpin }] }}>
            <Ionicons
              name="time-outline"
              size={22}
              color={offer.textColor + "99"}
            />
          </Animated.View>
          <Text
            style={[
              styles.offerMetaText,
              {
                color: offer.textColor + "b8",
                textAlign,
                writingDirection: isRTL ? "rtl" : "ltr",
              },
            ]}
          >
            {offer.endLabel}
          </Text>
        </View>

        <View style={[styles.offerMetaRow, { flexDirection: rowDirection, gap: 4 }]}>
          <Text
            style={[
              styles.offerLinkText,
              {
                color: offer.textColor,
                textAlign,
                writingDirection: isRTL ? "rtl" : "ltr",
              },
            ]}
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
  );
}

export default function OffersScreen() {
  const { t, isRTL } = useLanguage();
  const { colors } = useTheme();
  const nav = useNavigation<any>();
  const clockRotation = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const rotationLoop = Animated.loop(
      Animated.timing(clockRotation, {
        toValue: 1,
        duration: CLOCK_ROTATION_DURATION_MS,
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

  const offers: OfferDefinition[] = [
    {
      id: "1",
      icon: "flash-outline",
      title: t("earlyPaymentBonus"),
      description: t("earlyPaymentDesc"),
      badge: t("payment"),
      backgroundColor: colors.primary,
      textColor: colors.primaryForeground,
      discount: "2x",
      endLabel: t("endsFeb28"),
    },
    {
      id: "2",
      icon: "people-outline",
      title: t("referralDoublePoints"),
      description: t("referralDoubleDesc"),
      badge: t("referral"),
      backgroundColor: "#d97706",
      textColor: "#fff",
      discount: "2x",
      endLabel: t("endsFeb28"),
    },
    {
      id: "3",
      icon: "star-outline",
      title: t("ramadanSpecial"),
      description: t("ramadanDesc"),
      badge: t("campaign"),
      backgroundColor: "#059669",
      textColor: "#fff",
      discount: "15%",
      endLabel: t("endsMar31"),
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
            badgeCount={NOTIFICATION_BADGE_COUNT}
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
          <OfferCard
            key={offer.id}
            offer={offer}
            isRTL={isRTL}
            clockSpin={clockSpin}
            onPress={() => nav.navigate("OfferDetail", { id: offer.id })}
          />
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
  cardHeaderRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 10,
    marginBottom: 12,
  },
  cardHeaderStart: {
    alignItems: "center",
    gap: 10,
  },
  cardFooterRow: {
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 16,
  },
  icon: {
    width: 48,
    height: 48,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
  },
  badge: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 20,
  },
  badgeText: {
    fontSize: 11,
    fontWeight: "700",
    letterSpacing: 0.4,
    textAlign: "center",
  },
  discountBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
  },
  discountText: {
    fontSize: 16,
    fontWeight: "700",
    textAlign: "center",
  },
  offerTitle: {
    fontSize: 20,
    fontWeight: "700",
  },
  offerDescription: {
    marginTop: 8,
    fontSize: 13,
    lineHeight: 20,
  },
  offerMetaRow: {
    alignItems: "center",
    gap: 6,
  },
  offerMetaText: {
    fontSize: 12,
  },
  offerLinkText: {
    fontSize: 13,
    fontWeight: "600",
  },
});
