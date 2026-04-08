import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Image,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { useLanguage } from "@/context/LanguageContext";
import { useTheme } from "@/context/ThemeContext";
import { useLayoutDefaults } from "@/utils/layoutDefaults";
import { APP_LOGO } from "@/constants/images";

export default function LoginScreen() {
  const { t } = useLanguage();
  const { colors } = useTheme();
  const nav = useNavigation<any>();
  const [showPassword, setShowPassword] = useState(false);
  const { direction, rowDirection, textAlign, writingDirection, alignEnd } =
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
      testID="login-screen"
    >
      <View style={styles.inner}>
        <Image
          source={APP_LOGO}
          defaultSource={APP_LOGO}
          fadeDuration={0}
          style={styles.logo}
          resizeMode="contain"
        />
        <Text style={[styles.title, { color: colors.primary, textAlign }]}>
          {t("welcomeBackTitle")}
        </Text>
        <Text style={[styles.subtitle, { color: "#6b7280", textAlign }]}>
          {t("signInSubtitle")}
        </Text>

        <View style={{ gap: 16, marginTop: 32, width: "100%" }}>
          <View>
            <Text
              style={[
                styles.label,
                { color: colors.mutedForeground, textAlign },
              ]}
            >
              {t("emailOrPhone")}
            </Text>
            <View
              style={[
                styles.inputWrap,
                {
                  backgroundColor: colors.muted,
                  borderColor: colors.border,
                  flexDirection: rowDirection,
                },
              ]}
            >
              <Ionicons
                name="mail-outline"
                size={16}
                color={colors.mutedForeground}
              />
              <TextInput
                testID="email-input"
                placeholder={t("emailPlaceholder")}
                placeholderTextColor={colors.mutedForeground}
                defaultValue="ahmed@email.com"
                style={[
                  styles.input,
                  {
                    color: colors.foreground,
                    textAlign,
                    writingDirection,
                  },
                ]}
              />
            </View>
          </View>
          <View>
            <Text
              style={[
                styles.label,
                { color: colors.mutedForeground, textAlign },
              ]}
            >
              {t("password")}
            </Text>
            <View
              style={[
                styles.inputWrap,
                {
                  backgroundColor: colors.muted,
                  borderColor: colors.border,
                  flexDirection: rowDirection,
                },
              ]}
            >
              <Ionicons
                name="lock-closed-outline"
                size={16}
                color={colors.mutedForeground}
              />
              <TextInput
                testID="password-input"
                placeholder={t("passwordPlaceholder")}
                placeholderTextColor={colors.mutedForeground}
                defaultValue="password"
                secureTextEntry={!showPassword}
                style={[
                  styles.input,
                  {
                    color: colors.foreground,
                    flex: 1,
                    textAlign,
                    writingDirection,
                  },
                ]}
              />
              <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
                <Ionicons
                  name={showPassword ? "eye-off-outline" : "eye-outline"}
                  size={16}
                  color={colors.mutedForeground}
                />
              </TouchableOpacity>
            </View>
          </View>
          <TouchableOpacity
            style={{ alignSelf: alignEnd }}
          >
            <Text style={[styles.forgot, { color: colors.primary }]}>
              {t("forgotPassword")}
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            testID="sign-in-button"
            onPress={() => nav.replace("MainTabs")}
            style={[styles.signInBtn, { backgroundColor: colors.primary }]}
          >
            <Text
              style={[styles.signInText, { color: colors.primaryForeground }]}
            >
              {t("signIn")}
            </Text>
          </TouchableOpacity>
          <Text style={[styles.otp, { color: colors.mutedForeground }]}>
            {t("signInWithOtp")}
          </Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", padding: 24 },
  inner: { alignItems: "center", width: "100%" },
  logo: { width: 80, height: 80, marginBottom: 16 },
  title: { fontSize: 28, fontWeight: "700" },
  subtitle: { fontSize: 14, marginTop: 4 },
  label: { fontSize: 12, fontWeight: "500", marginBottom: 6 },
  inputWrap: {
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 12,
    borderWidth: 1,
    paddingHorizontal: 12,
    gap: 8,
  },
  input: { flex: 1, paddingVertical: 12, fontSize: 14 },
  forgot: { fontSize: 12, fontWeight: "500" },
  signInBtn: {
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 8,
  },
  signInText: { fontSize: 16, fontWeight: "600" },
  otp: { fontSize: 12, textAlign: "center", marginTop: 8 },
});



