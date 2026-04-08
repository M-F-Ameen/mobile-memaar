import React, { useEffect, useMemo, useState } from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  useWindowDimensions,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import ScreenHeader from "@/components/ScreenHeader";
import ProfileContactCard from "@/components/profile/ProfileContactCard";
import ProfileHeroCard from "@/components/profile/ProfileHeroCard";
import ProfileMenuSection, {
  type ProfileMenuItem,
} from "@/components/profile/ProfileMenuSection";
import { useLanguage } from "@/context/LanguageContext";
import { useTheme } from "@/context/ThemeContext";
import type { RootNavigationProp } from "@/navigation/types";
import { api } from "@/services/api";
import type { User } from "@/types";
import { useLayoutDefaults } from "@/utils/layoutDefaults";

export default function ProfileScreen() {
  const { t } = useLanguage();
  const { colors } = useTheme();
  const nav = useNavigation<RootNavigationProp>();
  const { width } = useWindowDimensions();
  const [user, setUser] = useState<User | null>(null);
  const { isArabic, direction, rowDirection, textAlign, writingDirection } =
    useLayoutDefaults();

  const isCompact = width < 380;
  const horizontalPadding = isCompact ? 16 : 20;

  useEffect(() => {
    api.getUser().then(setUser);
  }, []);

  const menuItems: ProfileMenuItem[] = useMemo(
    () => [
      {
        icon: "settings-outline",
        label: t("settings"),
        onPress: () => nav.navigate("Settings"),
        testID: "menu-settings",
      },
      {
        icon: "document-text-outline",
        label: t("myContracts"),
        onPress: () => nav.navigate("Contracts"),
        testID: "menu-contracts",
      },
      {
        icon: "card-outline",
        label: t("installments"),
        onPress: () => nav.navigate("Installments"),
        testID: "menu-installments",
      },
      {
        icon: "people-outline",
        label: t("referrals"),
        onPress: () => nav.navigate("Referral"),
        testID: "menu-referral",
      },
      {
        icon: "folder-outline",
        label: t("documents"),
        onPress: () => nav.navigate("Documents"),
        testID: "menu-documents",
      },
      {
        icon: "headset-outline",
        label: t("support"),
        iconColor: colors.success,
        onPress: () => nav.navigate("Support"),
        testID: "menu-support",
      },
    ],
    [colors.success, nav, t],
  );

  if (!user) return null;

  return (
    <ScrollView
      style={{
        flex: 1,
        backgroundColor: colors.background,
        direction,
      }}
      contentContainerStyle={{
        paddingBottom: 100,
        paddingHorizontal: horizontalPadding,
      }}
      testID="profile-screen"
    >
      <ScreenHeader
        title={t("profile")}
        showBack={false}
        actionIcon="settings-outline"
        onActionPress={() => nav.navigate("Settings")}
        notificationTestID="settings-button"
      />

      <View style={styles.content}>
        <ProfileHeroCard
          user={user}
          colors={colors}
          isArabic={isArabic}
          title={
            isArabic
              ? "ملف منظم وسريع للوصول إلى أهم بياناتك."
              : "A polished profile hub for your most important account details."
          }
          onEdit={() => nav.navigate("EditProfile")}
        />

        <ProfileContactCard
          emailLabel={t("email")}
          email={user.email}
          phoneLabel={t("phone")}
          phone={user.phone}
          colors={colors}
          isArabic={isArabic}
        />

        <ProfileMenuSection items={menuItems} colors={colors} isArabic={isArabic} />

        <TouchableOpacity
          testID="logout-button"
          onPress={() => nav.replace("Splash")}
          style={[
            styles.logoutButton,
            {
              borderColor: colors.destructive + "40",
              backgroundColor: colors.destructive + "08",
              flexDirection: rowDirection,
            },
          ]}
        >
          <Ionicons name="log-out-outline" size={20} color={colors.destructive} />
          <Text
            style={[
              styles.logoutText,
              {
                color: colors.destructive,
                textAlign,
                writingDirection,
              },
            ]}
          >
            {t("logout")}
          </Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: {
    gap: 18,
  },
  logoutButton: {
    marginBottom: 8,
    paddingVertical: 16,
    borderRadius: 24,
    borderWidth: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
  },
  logoutText: {
    fontSize: 15,
    fontWeight: "700",
  },
});



