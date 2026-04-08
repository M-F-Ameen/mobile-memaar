import React from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRoute, useNavigation } from "@react-navigation/native";
import { useLanguage } from "@/context/LanguageContext";
import { useTheme } from "@/context/ThemeContext";
import ScreenHeader from "@/components/ScreenHeader";
import { useLayoutDefaults } from "@/utils/layoutDefaults";

const offersContent: Record<string, any> = {
  "1": {
    icon: "flash-outline",
    bg: null,
    discount: "2x",
    end: "2025-02-28",
    title: { en: "Early Payment Bonus", ar: "مكافأة الدفع المبكر" },
    desc: {
      en: "Pay your installments early and earn 2x loyalty points.",
      ar: "ادفع أقساطك مبكراً واحصل على نقاط ولاء مضاعفة.",
    },
    steps: {
      en: [
        "Pay before the due date",
        "Points are automatically doubled",
        "Check your wallet for balance",
      ],
      ar: [
        "ادفع قبل تاريخ الاستحقاق",
        "يتم مضاعفة النقاط تلقائياً",
        "تحقق من محفظتك",
      ],
    },
    terms: {
      en: [
        "Valid for early payments only.",
        "Max 5,000 pts per installment.",
        "Cannot combine with other offers.",
        "Valid until Feb 28, 2025.",
      ],
      ar: [
        "صالح للدفعات المبكرة فقط.",
        "الحد الأقصى 5,000 نقطة لكل قسط.",
        "لا يمكن دمجه مع عروض أخرى.",
        "ساري حتى 28 فبراير 2025.",
      ],
    },
    navTo: "Installments",
  },
  "2": {
    icon: "people-outline",
    bg: "#d97706",
    discount: "2x",
    end: "2025-02-28",
    title: { en: "Referral Double Points", ar: "نقاط مضاعفة للإحالة" },
    desc: {
      en: "Refer a friend and both earn double points.",
      ar: "قم بإحالة صديق وكلاكما يحصل على نقاط مضاعفة.",
    },
    steps: {
      en: [
        "Share your referral link",
        "Friend signs up and buys",
        "Both earn double points",
      ],
      ar: [
        "شارك رابط الإحالة",
        "يسجل صديقك ويشتري",
        "كلاكما يحصل على نقاط مضاعفة",
      ],
    },
    terms: {
      en: [
        "Both must be customers.",
        "Referee must complete purchase.",
        "No limit on referrals.",
        "Valid until Feb 28, 2025.",
      ],
      ar: [
        "يجب أن يكون كلاكما عملاء.",
        "يجب إتمام عملية الشراء.",
        "لا حد لعدد الإحالات.",
        "ساري حتى 28 فبراير 2025.",
      ],
    },
    navTo: "Referral",
  },
  "3": {
    icon: "star-outline",
    bg: "#059669",
    discount: "15%",
    end: "2025-03-31",
    title: { en: "Ramadan Special Offer", ar: "عرض رمضان الخاص" },
    desc: {
      en: "Exclusive Ramadan discounts on select units.",
      ar: "خصومات رمضان الحصرية على وحدات مختارة.",
    },
    steps: {
      en: [
        "Browse available units",
        "Select a Ramadan-badged unit",
        "Complete booking for discount",
      ],
      ar: [
        "تصفح الوحدات المتاحة",
        "اختر وحدة تحمل شارة رمضان",
        "أكمل الحجز لتثبيت الخصم",
      ],
    },
    terms: {
      en: [
        "Applies to select units only.",
        "Min 10% down payment.",
        "Cannot combine.",
        "Valid until Mar 31, 2025.",
      ],
      ar: [
        "ينطبق على وحدات مختارة.",
        "الحد الأدنى 10%.",
        "لا يمكن الدمج.",
        "ساري حتى 31 مارس 2025.",
      ],
    },
    navTo: "Units",
  },
};

export default function OfferDetailScreen() {
  const route = useRoute<any>();
  const nav = useNavigation<any>();
  const { t } = useLanguage();
  const { colors } = useTheme();
  const { direction, isArabic, rowDirection, textAlign, writingDirection } =
    useLayoutDefaults();
  const offer = offersContent[route.params?.id];
  if (!offer)
    return (
      <View>
        <Text>Not found</Text>
      </View>
    );

  const lang = isArabic ? "ar" : "en";
  const bg = offer.bg || colors.primary;
  const textColor = offer.bg ? "#ffffff" : colors.primaryForeground;

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: colors.background,
        direction,
      }}
    >
      <ScreenHeader title={isArabic ? "تفاصيل العرض" : "Offer Details"} />
      <ScrollView
        contentContainerStyle={{ padding: 20, gap: 20, paddingBottom: 100 }}
      >
        <View style={[styles.hero, { backgroundColor: bg }]}>
          <Ionicons name={offer.icon} size={28} color={textColor} />
          <Text
            style={{
              fontSize: 22,
              fontWeight: "700",
              color: textColor,
              marginTop: 12,
              textAlign,
              writingDirection,
            }}
          >
            {offer.title[lang]}
          </Text>
          <Text
            style={{
              fontSize: 14,
              color: textColor + "aa",
              marginTop: 8,
              lineHeight: 20,
              textAlign,
              writingDirection,
            }}
          >
            {offer.desc[lang]}
          </Text>
          <View
            style={{
              flexDirection: rowDirection,
              alignItems: "center",
              gap: 6,
              marginTop: 12,
            }}
          >
            <Ionicons name="time-outline" size={14} color={textColor + "99"} />
            <Text style={{ fontSize: 12, color: textColor + "99", textAlign }}>
              {isArabic ? `ينتهي: ${offer.end}` : `Ends: ${offer.end}`}
            </Text>
          </View>
        </View>

        <Text
          style={{
            fontSize: 18,
            fontWeight: "700",
            color: colors.foreground,
            textAlign,
            writingDirection,
          }}
        >
          {isArabic ? "كيفية الاستفادة" : "How to Use"}
        </Text>
        {offer.steps[lang].map((step: string, i: number) => (
          <View
            key={i}
            style={[
              styles.stepCard,
              {
                backgroundColor: colors.card,
                borderColor: colors.border,
                flexDirection: rowDirection,
              },
            ]}
          >
            <View
              style={[
                styles.stepNum,
                { backgroundColor: colors.accent + "15" },
              ]}
            >
              <Text
                style={{
                  fontSize: 14,
                  fontWeight: "700",
                  color: colors.accent,
                  textAlign: "center",
                  writingDirection,
                }}
              >
                {i + 1}
              </Text>
            </View>
            <Text
              style={{
                fontSize: 14,
                color: colors.foreground,
                flex: 1,
                textAlign,
                writingDirection,
              }}
            >
              {step}
            </Text>
          </View>
        ))}

        <Text
          style={{
            fontSize: 18,
            fontWeight: "700",
            color: colors.foreground,
            textAlign,
            writingDirection,
          }}
        >
          {isArabic ? "الشروط والأحكام" : "Terms & Conditions"}
        </Text>
        <View
          style={[
            styles.termsCard,
            { backgroundColor: colors.card, borderColor: colors.border },
          ]}
        >
          {offer.terms[lang].map((term: string, i: number) => (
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
                size={16}
                color={colors.success}
                style={{ marginTop: 2 }}
              />
              <Text
                style={{
                  fontSize: 13,
                  color: colors.mutedForeground,
                  flex: 1,
                  lineHeight: 20,
                  textAlign,
                  writingDirection,
                }}
              >
                {term}
              </Text>
            </View>
          ))}
        </View>

        <TouchableOpacity
          onPress={() => nav.navigate(offer.navTo)}
          style={[styles.cta, { backgroundColor: colors.accent }]}
        >
          <Text
            style={{
              fontSize: 16,
              fontWeight: "700",
              color: colors.accentForeground,
              textAlign,
              writingDirection,
            }}
          >
            {isArabic ? "استفد من العرض" : "Claim Offer"}
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  hero: { borderRadius: 24, padding: 24 },
  stepCard: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
  },
  stepNum: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
  },
  termsCard: { borderRadius: 24, padding: 20, borderWidth: 1 },
  cta: { paddingVertical: 16, borderRadius: 24, alignItems: "center" },
});



