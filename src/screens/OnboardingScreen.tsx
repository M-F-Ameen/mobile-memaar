import React, { useState } from "react";
import { View, Text, TouchableOpacity, StyleSheet, Image } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { useTheme } from "@/context/ThemeContext";

const slides = [
  {
    icon: "business-outline" as const,
    titleKey: "onboarding1Title",
    subtitleKey: "onboarding1Subtitle",
  },
  {
    icon: "star-outline" as const,
    titleKey: "onboarding2Title",
    subtitleKey: "onboarding2Subtitle",
  },
  {
    icon: "gift-outline" as const,
    titleKey: "onboarding3Title",
    subtitleKey: "onboarding3Subtitle",
  },
];

export default function OnboardingScreen() {
  const { colors } = useTheme();
  const nav = useNavigation<any>();
  const [current, setCurrent] = useState(0);
  const isLast = current === slides.length - 1;
  const slide = slides[current];

  // Force English for onboarding
  const t = (key: string) => {
    const translations = {
      skip: "Skip",
      next: "Next",
      getStarted: "Get Started",
      onboarding1Title: "Manage Your Properties",
      onboarding1Subtitle:
        "View all your units, contracts, and payment schedules in one place.",
      onboarding2Title: "Earn Loyalty Points",
      onboarding2Subtitle:
        "Get rewarded for every payment and refer friends to earn more.",
      onboarding3Title: "Redeem Rewards",
      onboarding3Subtitle:
        "Use your points for discounts, upgrades, and exclusive services.",
    };
    return translations[key as keyof typeof translations] || key;
  };

  return (
    <View
      style={[styles.container, { backgroundColor: colors.background }]}
      testID="onboarding-screen"
    >
      <View style={styles.skipRow}>
        <TouchableOpacity
          testID="skip-button"
          onPress={() => nav.replace("Login")}
        >
          <Text style={[styles.skip, { color: colors.accent }]}>
            {t("skip")}
          </Text>
        </TouchableOpacity>
      </View>
      <View style={styles.center}>
        <View style={styles.logoBox}>
          <Image
            source={require("../../assets/original logo.png")}
            style={styles.logo}
            resizeMode="contain"
          />
        </View>
        <Text style={[styles.title, { color: colors.foreground }]}>
          {current === 0 ? "Memaar Degla" : t(slide.titleKey)}
        </Text>
        <Text style={[styles.subtitle, { color: colors.mutedForeground }]}>
          {t(slide.subtitleKey)}
        </Text>
      </View>
      <View style={styles.bottom}>
        <View style={styles.dots}>
          {slides.map((_, i) => (
            <View
              key={i}
              style={[
                styles.dot,
                {
                  backgroundColor:
                    i === current
                      ? colors.accent
                      : colors.mutedForeground + "40",
                  width: i === current ? 32 : 8,
                },
              ]}
            />
          ))}
        </View>
        <TouchableOpacity
          testID="next-button"
          onPress={() =>
            isLast ? nav.replace("Login") : setCurrent((c) => c + 1)
          }
          style={[styles.nextBtn, { backgroundColor: colors.primary }]}
        >
          <Text style={[styles.nextText, { color: colors.primaryForeground }]}>
            {isLast ? t("getStarted") : t("next")}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 24 },
  skipRow: { alignItems: "flex-end", paddingTop: 12 },
  skip: { fontSize: 14, fontWeight: "600" },
  center: { flex: 1, alignItems: "center", justifyContent: "center" },
  logoBox: {
    width: 144,
    height: 144,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 32,
  },
  logo: { width: "100%", height: "100%" },
  title: {
    fontSize: 24,
    fontWeight: "700",
    textAlign: "center",
    marginBottom: 12,
  },
  subtitle: { fontSize: 14, textAlign: "center", maxWidth: 280 },
  bottom: { gap: 24 },
  dots: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
  },
  dot: { height: 8, borderRadius: 4 },
  nextBtn: { paddingVertical: 14, borderRadius: 12, alignItems: "center" },
  nextText: { fontSize: 16, fontWeight: "600" },
});
