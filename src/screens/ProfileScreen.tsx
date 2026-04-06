import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Image,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { useLanguage } from "@/context/LanguageContext";
import { useTheme } from "@/context/ThemeContext";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { api } from "@/services/api";
import type { User } from "@/types";
import type { RootNavigationProp } from "@/navigation/types";

export default function ProfileScreen() {
  const { t, isRTL } = useLanguage();
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();
  const nav = useNavigation<RootNavigationProp>();
  const [user, setUser] = useState<User | null>(null);
  const rowDirection = isRTL ? "row-reverse" : "row";
  const textAlign = isRTL ? "right" : "left";
  const alignStart = isRTL ? "flex-end" : "flex-start";

  useEffect(() => {
    api.getUser().then(setUser);
  }, []);

  const menuItems = [
    {
      icon: "document-text-outline" as const,
      label: t("myContracts"),
      screen: "Contracts" as const,
    },
    {
      icon: "card-outline" as const,
      label: t("installments"),
      screen: "Installments" as const,
    },
    {
      icon: "people-outline" as const,
      label: t("referrals"),
      screen: "Referral" as const,
    },
    {
      icon: "folder-outline" as const,
      label: t("documents"),
      screen: "Documents" as const,
    },
    {
      icon: "headset-outline" as const,
      label: t("support"),
      screen: "Support" as const,
      iconColor: colors.success,
    },
  ];

  if (!user) return null;

  return (
    <ScrollView
      style={{
        flex: 1,
        backgroundColor: colors.background,
        direction: isRTL ? "rtl" : "ltr",
      }}
      contentContainerStyle={{ paddingBottom: 100 }}
      testID="profile-screen"
    >
      <View
        style={[
          styles.header,
          {
            paddingTop: insets.top + 16,
            flexDirection: rowDirection,
            direction: isRTL ? "rtl" : "ltr",
          },
        ]}
      >
        <TouchableOpacity
          testID="settings-button"
          onPress={() => nav.navigate("Settings")}
          style={[styles.headerBtn, { backgroundColor: colors.muted }]}
        >
          <Ionicons
            name="settings-outline"
            size={22}
            color={colors.foreground}
          />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: colors.foreground }]}>
          {t("profile")}
        </Text>
      </View>
      <View
        style={[styles.heroCard, { backgroundColor: colors.primary }]}
        testID="profile-hero"
      >
        <View style={styles.avatarWrap}>
          <View style={[styles.avatar, { borderColor: colors.accent }]}>
            <View
              style={[styles.avatarInner, { backgroundColor: colors.card }]}
            >
              <Image
                source={require("../../assets/user-image.jpg")}
                style={styles.avatarImage}
                resizeMode="cover"
              />
            </View>
          </View>
          <TouchableOpacity
            testID="edit-profile-button"
            onPress={() => nav.navigate("EditProfile")}
            style={[styles.editBtn, { backgroundColor: colors.accent }]}
          >
            <Ionicons name="pencil" size={14} color={colors.accentForeground} />
          </TouchableOpacity>
        </View>
        <Text
          style={{
            fontSize: 22,
            fontWeight: "700",
            color: colors.primaryForeground,
            marginTop: 16,
            textAlign,
          }}
        >
          {isRTL ? user.nameAr : user.name}
        </Text>
        <Text
          style={{
            fontSize: 14,
            color: colors.primaryForeground + "80",
            marginTop: 2,
            textAlign,
          }}
        >
          {user.customerCode}
        </Text>
        <View
          style={[
            styles.tierRow,
            {
              backgroundColor: colors.accent + "18",
              flexDirection: rowDirection,
            },
          ]}
        >
          <Ionicons name="star" size={14} color={colors.accent} />
          <Text
            style={{ fontSize: 13, color: colors.accent, fontWeight: "600" }}
          >
            {user.tier}
          </Text>
        </View>
      </View>
      <View
        style={[
          styles.contactCard,
          { backgroundColor: colors.card, borderColor: colors.border },
        ]}
        testID="contact-info"
      >
        <View style={[styles.contactRow, { flexDirection: rowDirection }]}>
          <View
            style={[
              styles.contactIcon,
              { backgroundColor: colors.info + "15" },
            ]}
          >
            <Ionicons name="mail-outline" size={20} color={colors.info} />
          </View>
          <View style={{ alignItems: alignStart }}>
            <Text style={{ fontSize: 11, color: colors.mutedForeground }}>
              {t("email")}
            </Text>
            <Text
              style={{
                fontSize: 14,
                fontWeight: "500",
                color: colors.foreground,
                textAlign,
              }}
            >
              {user.email}
            </Text>
          </View>
        </View>
        <View style={[styles.divider, { backgroundColor: colors.border }]} />
        <View style={[styles.contactRow, { flexDirection: rowDirection }]}>
          <View
            style={[
              styles.contactIcon,
              { backgroundColor: colors.success + "15" },
            ]}
          >
            <Ionicons name="call-outline" size={20} color={colors.success} />
          </View>
          <View style={{ alignItems: alignStart }}>
            <Text style={{ fontSize: 11, color: colors.mutedForeground }}>
              {t("phone")}
            </Text>
            <Text
              style={{
                fontSize: 14,
                fontWeight: "500",
                color: colors.foreground,
                textAlign,
              }}
            >
              {user.phone}
            </Text>
          </View>
        </View>
      </View>
      <View
        style={[
          styles.menuCard,
          { backgroundColor: colors.card, borderColor: colors.border },
        ]}
        testID="profile-menu"
      >
        {menuItems.map(({ icon, label, screen, iconColor }, i) => (
          <React.Fragment key={screen}>
            <TouchableOpacity
              testID={`menu-${screen.toLowerCase()}`}
              onPress={() => nav.navigate(screen)}
              style={[styles.menuItem, { flexDirection: rowDirection }]}
            >
              <View
                style={[
                  styles.menuIcon,
                  { backgroundColor: (iconColor || colors.primary) + "15" },
                ]}
              >
                <Ionicons
                  name={icon}
                  size={20}
                  color={iconColor || colors.primary}
                />
              </View>
              <Text
                style={{
                  flex: 1,
                  fontSize: 15,
                  fontWeight: "500",
                  color: colors.foreground,
                  textAlign,
                }}
              >
                {label}
              </Text>
              <Ionicons
                name={isRTL ? "chevron-back" : "chevron-forward"}
                size={20}
                color={colors.mutedForeground}
              />
            </TouchableOpacity>
            {i < menuItems.length - 1 && (
              <View
                style={[styles.divider, { backgroundColor: colors.border }]}
              />
            )}
          </React.Fragment>
        ))}
      </View>
      <TouchableOpacity
        testID="logout-button"
        onPress={() => nav.replace("Splash")}
        style={[
          styles.logoutBtn,
          {
            borderColor: colors.destructive + "40",
            backgroundColor: colors.destructive + "08",
            flexDirection: rowDirection,
          },
        ]}
      >
        <Ionicons name="log-out-outline" size={20} color={colors.destructive} />
        <Text
          style={{ fontSize: 15, fontWeight: "600", color: colors.destructive }}
        >
          {t("logout")}
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );
}
const styles = StyleSheet.create({
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingBottom: 8,
  },
  headerTitle: { fontSize: 20, fontWeight: "700" },
  headerBtn: {
    width: 40,
    height: 40,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
  },
  heroCard: {
    marginHorizontal: 20,
    marginTop: 8,
    borderRadius: 24,
    paddingTop: 32,
    paddingBottom: 24,
    alignItems: "center",
    overflow: "hidden",
  },
  avatarWrap: { position: "relative" },
  avatar: {
    width: 112,
    height: 112,
    borderRadius: 56,
    borderWidth: 3,
    padding: 3,
  },
  avatarInner: {
    flex: 1,
    borderRadius: 54,
    alignItems: "center",
    justifyContent: "center",
  },
  avatarImage: {
    width: "100%",
    height: "100%",
    borderRadius: 54,
  },
  editBtn: {
    position: "absolute",
    bottom: -2,
    right: -2,
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
  },
  tierRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginTop: 12,
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: 20,
  },
  contactCard: {
    marginHorizontal: 20,
    marginTop: 20,
    borderRadius: 24,
    borderWidth: 1,
    overflow: "hidden",
  },
  contactRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 16,
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
  contactIcon: {
    width: 40,
    height: 40,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
  },
  divider: { height: 1, marginHorizontal: 20 },
  menuCard: {
    marginHorizontal: 20,
    marginTop: 20,
    borderRadius: 24,
    borderWidth: 1,
    overflow: "hidden",
  },
  menuItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 16,
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
  menuIcon: {
    width: 40,
    height: 40,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
  },
  logoutBtn: {
    marginHorizontal: 20,
    marginTop: 20,
    paddingVertical: 16,
    borderRadius: 24,
    borderWidth: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
  },
});
