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
import { useSafeAreaInsets } from "react-native-safe-area-context";
import IconActionButton from "@/components/IconActionButton";
import ProfileContactCard from "@/components/profile/ProfileContactCard";
import ProfileHeroCard from "@/components/profile/ProfileHeroCard";
import ProfileMenuSection, {
  type ProfileMenuItem,
} from "@/components/profile/ProfileMenuSection";
import { useLanguage } from "@/context/LanguageContext";
import { useTheme } from "@/context/ThemeContext";
import { api } from "@/services/api";
import type { User } from "@/types";
import type { RootNavigationProp } from "@/navigation/types";
import { useRTL } from "@/utils/rtl";

export default function ProfileScreen() {
  const { t } = useLanguage();
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();
  const nav = useNavigation<RootNavigationProp>();
  const { width } = useWindowDimensions();
  const [user, setUser] = useState<User | null>(null);

  const {
    isRTL,
    direction,
    rowDirection,
    textAlign,
    writingDirection,
    badgeAlign,
  } = useRTL();
  const isCompact = width < 380;
  const horizontalPadding = isCompact ? 16 : 20;
  const profileSubtitle = isRTL
    ? "Ø¥Ø¯Ø§Ø±Ø© Ø§Ù„Ø­Ø³Ø§Ø¨ ÙˆØ§Ù„ØªÙØ¶ÙŠÙ„Ø§Øª"
    : "Manage your account and preferences";

  useEffect(() => {
    api.getUser().then(setUser);
  }, []);

  const menuItems: ProfileMenuItem[] = useMemo(
    () => [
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

  const headerTitleBlock = (
    <View
      style={[
        styles.headerCenter,
        isRTL ? styles.headerCenterRtl : null,
        { direction },
      ]}
    >
      <Text
        style={[
          styles.headerTitle,
          {
            color: colors.foreground,
            textAlign,
            writingDirection,
          },
        ]}
      >
        {t("profile")}
      </Text>
      <Text
        style={[
          styles.headerSubtitle,
          {
            color: colors.mutedForeground,
            textAlign,
            writingDirection,
          },
        ]}
      >
        {profileSubtitle}
      </Text>
    </View>
  );

  const headerIcons = (
    <View style={[styles.headerIcons, { flexDirection: rowDirection }]}>
      <IconActionButton
        icon="settings-outline"
        onPress={() => nav.navigate("Settings")}
        backgroundColor={colors.muted}
        iconColor={colors.foreground}
        testID="settings-button"
      />
      <IconActionButton
        icon="notifications-outline"
        onPress={() => nav.navigate("Notifications")}
        iconColor={colors.foreground}
        boxed={false}
        testID="profile-notifications-button"
        badgeCount={3}
        badgeBackgroundColor="#d71920"
        badgeTextColor="#fff"
        badgeAlign={badgeAlign}
      />
    </View>
  );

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
      <View
        style={[
          styles.header,
          {
            paddingTop: insets.top + 16,
            direction,
          },
        ]}
      >
        {isRTL ? (
          <>
            {headerTitleBlock}
            {headerIcons}
          </>
        ) : (
          <>
            <View style={styles.headerSide}>
              <IconActionButton
                icon="settings-outline"
                onPress={() => nav.navigate("Settings")}
                backgroundColor={colors.muted}
                iconColor={colors.foreground}
                testID="settings-button"
              />
            </View>
            {headerTitleBlock}
            <View style={styles.headerSide}>
              <IconActionButton
                icon="notifications-outline"
                onPress={() => nav.navigate("Notifications")}
                iconColor={colors.foreground}
                boxed={false}
                testID="profile-notifications-button"
                badgeCount={3}
                badgeBackgroundColor="#d71920"
                badgeTextColor="#fff"
                badgeAlign={badgeAlign}
              />
            </View>
          </>
        )}
      </View>

      <View style={styles.content}>
        <ProfileHeroCard
          user={user}
          colors={colors}
          isRTL={isRTL}
          title={
            isRTL
              ? "Ù…Ù„Ù Ù…Ù†Ø¸Ù… ÙˆØ³Ø±ÙŠØ¹ Ù„Ù„ÙˆØµÙˆÙ„ Ø¥Ù„Ù‰ Ø£Ù‡Ù… Ø§Ù„Ø¨ÙŠØ§Ù†Ø§Øª."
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
          isRTL={isRTL}
        />

        <ProfileMenuSection items={menuItems} colors={colors} isRTL={isRTL} />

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
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 12,
    paddingBottom: 12,
  },
  headerSide: {
    width: 56,
    alignItems: "center",
    justifyContent: "center",
  },
  headerCenter: {
    flex: 1,
    gap: 4,
  },
  headerCenterRtl: {
    alignItems: "flex-end",
  },
  headerIcons: {
    width: 96,
    alignItems: "center",
    justifyContent: "flex-start",
    gap: 12,
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: "800",
  },
  headerSubtitle: {
    fontSize: 12,
    fontWeight: "500",
  },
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
