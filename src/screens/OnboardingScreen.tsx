import React, { useState } from "react";
import { View, Text, TouchableOpacity, StyleSheet, Image } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { useTheme } from "@/context/ThemeContext";
import { useLanguage } from "@/context/LanguageContext";
import { APP_LOGO } from "@/constants/images";
import { useLayoutDefaults } from "@/utils/layoutDefaults";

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
  const { t } = useLanguage();
  const nav = useNavigation<any>();
  const [current, setCurrent] = useState(0);
  const isLast = current === slides.length - 1;
  const slide = slides[current];
  const { direction, isArabic, textAlign, writingDirection, alignStart, rowDirection } =
    useLayoutDefaults();

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: colors.background,
          direction,
        },
      ]}
      testID="onboarding-screen"
    >
      <View
        style={[
          styles.skipRow,
          { alignItems: alignStart },
        ]}
      >
        <TouchableOpacity
          testID="skip-button"
          onPress={() => nav.navigate("Login")}
        >
          <Text
            style={[styles.skip, { color: colors.accent, textAlign, writingDirection }]}
          >
            {t("skip")}
          </Text>
        </TouchableOpacity>
      </View>
      <View style={styles.center}>
        <View style={styles.logoBox}>
          <Image
            source={APP_LOGO}
            defaultSource={APP_LOGO}
            fadeDuration={0}
            style={styles.logo}
            resizeMode="contain"
          />
        </View>
        <Text
          style={[styles.title, { color: colors.primary, textAlign, writingDirection }]}
        >
          {current === 0 ? "Memaar Degla" : t(slide.titleKey)}
        </Text>
        <Text
          style={[
            styles.subtitle,
            {
              color: "#6b7280",
              textAlign: isArabic ? textAlign : "center",
              writingDirection,
            },
          ]}
        >
          {t(slide.subtitleKey)}
        </Text>
      </View>
      <View style={styles.bottom}>
        <View
          style={[
            styles.dots,
            { flexDirection: rowDirection },
          ]}
        >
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
            isLast ? nav.navigate("Login") : setCurrent((c) => c + 1)
          }
          style={[
            styles.nextBtn,
            {
              borderColor: colors.primary,
              borderWidth: 2,
              backgroundColor: "transparent",
            },
          ]}
        >
          <Text
            style={[styles.nextText, { color: colors.primary, textAlign, writingDirection }]}
          >
            {isLast ? t("getStarted") : t("next")}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 24,
    paddingBottom: 100,
  },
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



