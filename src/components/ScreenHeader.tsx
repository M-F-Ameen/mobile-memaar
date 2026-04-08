import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import IconActionButton from "@/components/IconActionButton";
import UserAvatar from "@/components/UserAvatar";
import { useLanguage } from "@/context/LanguageContext";
import { useTheme } from "@/context/ThemeContext";
import type { RootNavigationProp } from "@/navigation/types";
import { useSafeAreaInsets } from "react-native-safe-area-context";

interface Props {
  title: string;
  showBack?: boolean;
  showNotification?: boolean;
  notificationCount?: number;
  onAvatarPress?: () => void;
  actionIcon?: keyof typeof Ionicons.glyphMap;
  onActionPress?: () => void;
  onNotificationPress?: () => void;
  testID?: string;
  avatarTestID?: string;
  notificationTestID?: string;
}

export default function ScreenHeader({
  title,
  showBack = true,
  showNotification = true,
  notificationCount = 3,
  onAvatarPress,
  actionIcon = "notifications-outline",
  onActionPress,
  onNotificationPress,
  testID = "screen-header",
  avatarTestID = "header-avatar",
  notificationTestID = "header-notifications-button",
}: Props) {
  const nav = useNavigation<RootNavigationProp>();
  const { lang } = useLanguage();
  const isRTL = lang === "ar";
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();
  const textAlign = isRTL ? "right" : "left";
  const writingDirection = isRTL ? "rtl" : "ltr";
  const backIcon: keyof typeof Ionicons.glyphMap = "arrow-back";
  const badgeAlign = isRTL ? "left" : "right";

  const actionsCluster = (
    <View
      style={[
        styles.actionsCluster,
        { flexDirection: isRTL ? "row-reverse" : "row" },
      ]}
    >
      {showNotification ? (
        <IconActionButton
          icon={actionIcon}
          onPress={
            onActionPress ??
            onNotificationPress ??
            (() => nav.navigate("Notifications"))
          }
          iconColor={colors.foreground}
          boxed={false}
          testID={notificationTestID}
          badgeCount={
            actionIcon === "notifications-outline" ? notificationCount : undefined
          }
          badgeBackgroundColor="#d71920"
          badgeTextColor="#fff"
          badgeAlign={badgeAlign}
        />
      ) : null}
      {showBack ? (
        <IconActionButton
          icon={backIcon}
          onPress={() => nav.goBack()}
          iconColor={colors.foreground}
          boxed={false}
          testID="back-button"
        />
      ) : null}
    </View>
  );

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: colors.background,
          paddingTop: insets.top + 14,
          direction: "ltr",
        },
      ]}
      testID={testID}
    >
      <View
        style={[
          styles.sideSlot,
          isRTL ? styles.sideSlotRtl : styles.sideSlotLtr,
        ]}
      >
        {isRTL ? actionsCluster : null}
      </View>

      <View
        style={[
          styles.titleSlot,
          isRTL ? styles.titleSlotRtl : styles.titleSlotLtr,
        ]}
      >
        <View
          style={[
            styles.titleCluster,
            { flexDirection: isRTL ? "row-reverse" : "row" },
          ]}
        >
          <UserAvatar
            onPress={
              onAvatarPress ??
              (() => nav.navigate("MainTabs", { screen: "Profile" }))
            }
            testID={avatarTestID}
          />
          <Text
            style={[
              styles.title,
              { color: colors.foreground, textAlign, writingDirection },
            ]}
            numberOfLines={1}
          >
            {title}
          </Text>
        </View>
      </View>

      <View
        style={[
          styles.sideSlot,
          isRTL ? styles.sideSlotRtl : styles.sideSlotLtr,
        ]}
      >
        {isRTL ? null : actionsCluster}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingBottom: 14,
    gap: 8,
  },
  sideSlot: {
    flexShrink: 0,
    justifyContent: "center",
  },
  sideSlotLtr: {
    alignItems: "flex-end",
  },
  sideSlotRtl: {
    alignItems: "flex-start",
  },
  actionsCluster: {
    alignItems: "center",
    gap: 10,
  },
  titleSlot: {
    flex: 1,
    minWidth: 0,
  },
  titleSlotLtr: {
    alignItems: "flex-start",
  },
  titleSlotRtl: {
    alignItems: "flex-end",
  },
  titleCluster: {
    alignItems: "center",
    gap: 10,
    maxWidth: "100%",
  },
  title: {
    flexShrink: 1,
    fontSize: 20,
    fontWeight: "700",
    textAlign: "left",
  },
});


