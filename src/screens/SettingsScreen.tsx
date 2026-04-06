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
          <View
            style={[
              styles.settingRow,
              {
                flexDirection: rowDirection,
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
                name={isDark ? "moon-outline" : "sunny-outline"}
                size={20}
                color={colors.primary}
              />
              <Text
                style={{
                  flex: 1,
                  fontSize: 15,
                  color: colors.foreground,
                  textAlign,
                }}
              >
                {isDark ? t("darkMode") : t("lightMode")}
              </Text>
            </View>
            <Switch
              testID="theme-toggle"
              value={isDark}
              onValueChange={toggleTheme}
              trackColor={{ true: colors.primary }}
            />
          </View>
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
          <View
            style={[
              styles.settingRow,
              {
                flexDirection: rowDirection,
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
                name="notifications-outline"
                size={20}
                color={colors.primary}
              />
              <Text
                style={{
                  flex: 1,
                  fontSize: 15,
                  color: colors.foreground,
                  textAlign,
                }}
              >
                {t("pushNotifications")}
              </Text>
            </View>
            <Switch
              testID="push-toggle"
              value={pushNotif}
              onValueChange={setPushNotif}
              trackColor={{ true: colors.primary }}
            />
          </View>
          <View
            style={[
              styles.settingRow,
              {
                flexDirection: rowDirection,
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
              <Ionicons name="mail-outline" size={20} color={colors.primary} />
              <Text
                style={{
                  flex: 1,
                  fontSize: 15,
                  color: colors.foreground,
                  textAlign,
                }}
              >
                {t("emailNotifications")}
              </Text>
            </View>
            <Switch
              testID="email-toggle"
              value={emailNotif}
              onValueChange={setEmailNotif}
              trackColor={{ true: colors.primary }}
            />
          </View>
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
});
