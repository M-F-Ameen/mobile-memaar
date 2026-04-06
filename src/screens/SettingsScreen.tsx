import React, { useState } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Switch,
  StyleSheet,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { useLanguage } from "@/context/LanguageContext";
import { useTheme } from "@/context/ThemeContext";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { APP_VERSION } from "@/constants";

export default function SettingsScreen() {
  const { t, lang, setLang, isRTL } = useLanguage();
  const { isDark, toggleTheme, colors } = useTheme();
  const insets = useSafeAreaInsets();
  const nav = useNavigation<any>();
  const [pushNotif, setPushNotif] = useState(true);
  const [emailNotif, setEmailNotif] = useState(true);

  // RTL/LTR layout helpers
  const rowDirection = isRTL ? "row-reverse" : "row";
  const textAlign = isRTL ? "right" : "left";
  const alignStart = isRTL ? "flex-end" : "flex-start";
  const marginStart = isRTL ? "marginLeft" : "marginRight";
  const marginEnd = isRTL ? "marginRight" : "marginLeft";
  const paddingStart = isRTL ? "paddingLeft" : "paddingRight";
  const paddingEnd = isRTL ? "paddingRight" : "paddingLeft";

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: colors.background,
        direction: isRTL ? "rtl" : "ltr",
      }}
      testID="settings-screen"
    >
      <View
        style={[
          styles.header,
          {
            paddingTop: insets.top + 14,
            flexDirection: rowDirection,
            direction: isRTL ? "rtl" : "ltr",
          },
        ]}
      >
        <View
          style={{
            flexDirection: rowDirection,
            alignItems: "center",
            gap: 8,
            direction: isRTL ? "rtl" : "ltr",
          }}
        >
          <TouchableOpacity
            onPress={() => nav.goBack()}
            style={[styles.backBtn, { backgroundColor: colors.muted }]}
          >
            <Ionicons
              name={isRTL ? "arrow-forward" : "arrow-back"}
              size={22}
              color={colors.foreground}
            />
          </TouchableOpacity>
          <Text
            style={[
              styles.headerTitle,
              { color: colors.foreground, textAlign },
            ]}
          >
            {t("settings")}
          </Text>
        </View>
        <View style={{ width: 40 }} />
      </View>
      <ScrollView
        contentContainerStyle={{
          padding: 20,
          gap: 20,
          paddingBottom: 100,
          direction: isRTL ? "rtl" : "ltr",
        }}
      >
        <View
          style={[
            styles.card,
            {
              backgroundColor: colors.card,
              borderColor: colors.border,
              direction: isRTL ? "rtl" : "ltr",
            },
          ]}
        >
          <Text
            style={[
              styles.sectionTitle,
              { color: colors.foreground, textAlign },
            ]}
          >
            {t("language")}
          </Text>
          {(["en", "ar"] as const).map((l) => (
            <TouchableOpacity
              key={l}
              testID={`lang-${l}`}
              onPress={() => setLang(l)}
              style={[
                styles.langRow,
                {
                  flexDirection: rowDirection,
                  backgroundColor:
                    lang === l ? colors.primary + "15" : "transparent",
                  direction: isRTL ? "rtl" : "ltr",
                },
              ]}
            >
              <View
                style={{
                  flexDirection: rowDirection,
                  alignItems: "center",
                  gap: 16,
                }}
              >
                <Ionicons
                  name="globe-outline"
                  size={20}
                  color={lang === l ? colors.primary : colors.mutedForeground}
                />
                <Text
                  style={{
                    flex: 1,
                    fontSize: 15,
                    color: lang === l ? colors.primary : colors.foreground,
                    fontWeight: lang === l ? "600" : "400",
                    textAlign,
                  }}
                >
                  {l === "en" ? t("english") : t("arabic")}
                </Text>
              </View>
              {lang === l && (
                <View
                  style={[
                    styles.activeDot,
                    { backgroundColor: colors.primary },
                  ]}
                />
              )}
            </TouchableOpacity>
          ))}
        </View>

        <View
          style={[
            styles.card,
            {
              backgroundColor: colors.card,
              borderColor: colors.border,
              direction: isRTL ? "rtl" : "ltr",
            },
          ]}
        >
          <Text
            style={[
              styles.sectionTitle,
              { color: colors.foreground, textAlign },
            ]}
          >
            {t("appearance")}
          </Text>
          <TouchableOpacity
            testID="theme-toggle"
            onPress={toggleTheme}
            style={[
              styles.optionButton,
              {
                backgroundColor: isDark ? colors.primary : colors.card,
                borderColor: isDark ? colors.primary : colors.border,
                direction: isRTL ? "rtl" : "ltr",
                shadowColor: isDark ? colors.primary : "#000",
              },
            ]}
            activeOpacity={0.8}
          >
            <View
              style={{
                flexDirection: rowDirection,
                alignItems: "center",
                gap: 16,
              }}
            >
              <View
                style={[
                  styles.optionIndicator,
                  {
                    backgroundColor: isDark
                      ? colors.primaryForeground
                      : colors.card,
                    borderColor: isDark
                      ? colors.primaryForeground
                      : colors.mutedForeground,
                    shadowColor: isDark
                      ? colors.primaryForeground
                      : colors.mutedForeground,
                  },
                ]}
              >
                {isDark && (
                  <View
                    style={[
                      styles.optionDot,
                      {
                        backgroundColor: colors.primaryForeground,
                        shadowColor: colors.primaryForeground,
                      },
                    ]}
                  />
                )}
              </View>
              <View style={{ flex: 1 }}>
                <Text
                  style={{
                    fontSize: 16,
                    fontWeight: "600",
                    color: isDark
                      ? colors.primaryForeground
                      : colors.foreground,
                    textAlign,
                    marginBottom: 2,
                  }}
                >
                  {isDark ? t("darkMode") : t("lightMode")}
                </Text>
                <Text
                  style={{
                    fontSize: 13,
                    color: isDark
                      ? colors.primaryForeground + "cc"
                      : colors.mutedForeground,
                    textAlign,
                  }}
                >
                  {isDark ? "Switch to dark theme" : "Switch to light theme"}
                </Text>
              </View>
              <Ionicons
                name={isDark ? "moon" : "sunny"}
                size={22}
                color={isDark ? colors.primaryForeground : colors.primary}
                style={{ opacity: 0.8 }}
              />
            </View>
          </TouchableOpacity>
        </View>

        <View
          style={[
            styles.card,
            {
              backgroundColor: colors.card,
              borderColor: colors.border,
              direction: isRTL ? "rtl" : "ltr",
            },
          ]}
        >
          <Text
            style={[
              styles.sectionTitle,
              { color: colors.foreground, textAlign },
            ]}
          >
            {t("notifications")}
          </Text>
          <TouchableOpacity
            testID="push-toggle"
            onPress={() => setPushNotif(!pushNotif)}
            style={[
              styles.optionButton,
              {
                backgroundColor: pushNotif ? colors.primary : colors.card,
                borderColor: pushNotif ? colors.primary : colors.border,
                direction: isRTL ? "rtl" : "ltr",
                shadowColor: pushNotif ? colors.primary : "#000",
              },
            ]}
            activeOpacity={0.8}
          >
            <View
              style={{
                flexDirection: rowDirection,
                alignItems: "center",
                gap: 16,
              }}
            >
              <View
                style={[
                  styles.optionIndicator,
                  {
                    backgroundColor: pushNotif
                      ? colors.primaryForeground
                      : colors.card,
                    borderColor: pushNotif
                      ? colors.primaryForeground
                      : colors.mutedForeground,
                    shadowColor: pushNotif
                      ? colors.primaryForeground
                      : colors.mutedForeground,
                  },
                ]}
              >
                {pushNotif && (
                  <View
                    style={[
                      styles.optionDot,
                      {
                        backgroundColor: colors.primaryForeground,
                        shadowColor: colors.primaryForeground,
                      },
                    ]}
                  />
                )}
              </View>
              <View style={{ flex: 1 }}>
                <Text
                  style={{
                    fontSize: 16,
                    fontWeight: "600",
                    color: pushNotif
                      ? colors.primaryForeground
                      : colors.foreground,
                    textAlign,
                    marginBottom: 2,
                  }}
                >
                  {t("pushNotifications")}
                </Text>
                <Text
                  style={{
                    fontSize: 13,
                    color: pushNotif
                      ? colors.primaryForeground + "cc"
                      : colors.mutedForeground,
                    textAlign,
                  }}
                >
                  {pushNotif
                    ? "Receive push notifications"
                    : "Push notifications disabled"}
                </Text>
              </View>
              <Ionicons
                name="notifications"
                size={22}
                color={pushNotif ? colors.primaryForeground : colors.primary}
                style={{ opacity: 0.8 }}
              />
            </View>
          </TouchableOpacity>
          <TouchableOpacity
            testID="email-toggle"
            onPress={() => setEmailNotif(!emailNotif)}
            style={[
              styles.optionButton,
              {
                backgroundColor: emailNotif ? colors.primary : colors.card,
                borderColor: emailNotif ? colors.primary : colors.border,
                direction: isRTL ? "rtl" : "ltr",
                shadowColor: emailNotif ? colors.primary : "#000",
              },
            ]}
            activeOpacity={0.8}
          >
            <View
              style={{
                flexDirection: rowDirection,
                alignItems: "center",
                gap: 16,
              }}
            >
              <View
                style={[
                  styles.optionIndicator,
                  {
                    backgroundColor: emailNotif
                      ? colors.primaryForeground
                      : colors.card,
                    borderColor: emailNotif
                      ? colors.primaryForeground
                      : colors.mutedForeground,
                    shadowColor: emailNotif
                      ? colors.primaryForeground
                      : colors.mutedForeground,
                  },
                ]}
              >
                {emailNotif && (
                  <View
                    style={[
                      styles.optionDot,
                      {
                        backgroundColor: colors.primaryForeground,
                        shadowColor: colors.primaryForeground,
                      },
                    ]}
                  />
                )}
              </View>
              <View style={{ flex: 1 }}>
                <Text
                  style={{
                    fontSize: 16,
                    fontWeight: "600",
                    color: emailNotif
                      ? colors.primaryForeground
                      : colors.foreground,
                    textAlign,
                    marginBottom: 2,
                  }}
                >
                  {t("emailNotifications")}
                </Text>
                <Text
                  style={{
                    fontSize: 13,
                    color: emailNotif
                      ? colors.primaryForeground + "cc"
                      : colors.mutedForeground,
                    textAlign,
                  }}
                >
                  {emailNotif
                    ? "Receive email notifications"
                    : "Email notifications disabled"}
                </Text>
              </View>
              <Ionicons
                name="mail"
                size={22}
                color={emailNotif ? colors.primaryForeground : colors.primary}
                style={{ opacity: 0.8 }}
              />
            </View>
          </TouchableOpacity>
        </View>

        <View
          style={[
            styles.card,
            {
              backgroundColor: colors.card,
              borderColor: colors.border,
              direction: isRTL ? "rtl" : "ltr",
            },
          ]}
        >
          <Text
            style={[
              styles.sectionTitle,
              { color: colors.foreground, textAlign },
            ]}
          >
            {t("about")}
          </Text>
          <View style={[styles.settingRow, { flexDirection: rowDirection }]}>
            <Text
              style={{
                flex: 1,
                fontSize: 15,
                color: colors.foreground,
                textAlign,
              }}
            >
              {t("privacyPolicy")}
            </Text>
            <Ionicons
              name={isRTL ? "chevron-back" : "chevron-forward"}
              size={20}
              color={colors.mutedForeground}
            />
          </View>
          <View style={[styles.settingRow, { flexDirection: rowDirection }]}>
            <Text
              style={{
                flex: 1,
                fontSize: 15,
                color: colors.foreground,
                textAlign,
              }}
            >
              {t("appVersion")}
            </Text>
            <Text style={{ color: colors.mutedForeground, textAlign }}>
              {APP_VERSION}
            </Text>
          </View>
        </View>

        <TouchableOpacity
          testID="logout-button"
          onPress={() => nav.replace("Splash")}
          style={[styles.logoutBtn, { borderColor: colors.destructive }]}
        >
          <Text
            style={{
              fontSize: 15,
              fontWeight: "600",
              color: colors.destructive,
              textAlign,
            }}
          >
            {t("logout")}
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingBottom: 14,
    gap: 8,
  },
  backBtn: {
    width: 40,
    height: 40,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
  },
  headerTitle: { flex: 1, fontSize: 20, fontWeight: "700" },
  card: { borderRadius: 24, padding: 20, borderWidth: 1, gap: 12 },
  sectionTitle: { fontSize: 18, fontWeight: "700", marginBottom: 4 },
  langRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 16,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 16,
  },
  activeDot: { width: 12, height: 12, borderRadius: 6 },
  settingRow: { flexDirection: "row", alignItems: "center", gap: 16 },
  logoutBtn: {
    paddingVertical: 16,
    borderRadius: 24,
    borderWidth: 1.5,
    alignItems: "center",
  },
  optionButton: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 18,
    paddingHorizontal: 20,
    borderRadius: 20,
    borderWidth: 1.5,
    gap: 16,
    marginBottom: 8,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  optionIndicator: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2.5,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.15,
    shadowRadius: 2,
    elevation: 2,
  },
  optionDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 1.5,
    elevation: 1,
  },
});
