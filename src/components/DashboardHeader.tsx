import React from "react";
import { StyleSheet, Text, View } from "react-native";
import type { ThemeColors } from "@/constants/theme";
import IconActionButton from "@/components/IconActionButton";
import UserAvatar from "@/components/UserAvatar";
import { platformTextTight } from "@/utils/platformStyles";

interface DashboardHeaderProps {
  isRTL: boolean;
  topInset: number;
  colors: ThemeColors;
  greeting: string;
  notificationCount: number;
  notificationBadgeColor?: string;
  notificationBadgeTextColor?: string;
  horizontalPadding?: number;
  greetingMaxWidth?: number;
  onProfilePress: () => void;
  onSearchPress: () => void;
  onNotificationsPress: () => void;
}

export default function DashboardHeader({
  isRTL,
  topInset,
  colors,
  greeting,
  notificationCount,
  notificationBadgeColor,
  notificationBadgeTextColor,
  horizontalPadding = 20,
  greetingMaxWidth,
  onProfilePress,
  onSearchPress,
  onNotificationsPress,
}: DashboardHeaderProps) {
  const rowDirection = isRTL ? "row-reverse" : "row";

  const profileBlock = (
    <View style={[styles.profileBlock, { flexDirection: rowDirection }]}>
      <UserAvatar onPress={onProfilePress} />
      <Text
        style={[
          styles.greeting,
          {
            color: colors.foreground,
            textAlign: isRTL ? "right" : "left",
            writingDirection: isRTL ? "rtl" : "ltr",
            maxWidth: greetingMaxWidth,
          },
        ]}
        numberOfLines={1}
        ellipsizeMode="tail"
      >
        {greeting}
      </Text>
    </View>
  );

  const actionsBlock = (
    <View style={[styles.actionsBlock, { flexDirection: rowDirection }]}>
      <IconActionButton
        icon="search-outline"
        onPress={onSearchPress}
        backgroundColor={colors.muted}
        iconColor={colors.foreground}
        testID="search-button"
      />
      <IconActionButton
        icon="notifications-outline"
        onPress={onNotificationsPress}
        backgroundColor={colors.muted}
        iconColor={colors.foreground}
        testID="notifications-button"
        badgeCount={notificationCount}
        badgeBackgroundColor={notificationBadgeColor ?? colors.accent}
        badgeTextColor={notificationBadgeTextColor ?? colors.accentForeground}
        badgeAlign={isRTL ? "left" : "right"}
      />
    </View>
  );

  return (
    <View
      style={[
        styles.container,
        {
          paddingTop: topInset + 20,
          paddingHorizontal: horizontalPadding,
        },
      ]}
      testID="dashboard-header"
    >
      {isRTL ? actionsBlock : profileBlock}
      {isRTL ? profileBlock : actionsBlock}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingBottom: 12,
  },
  profileBlock: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  greeting: {
    fontSize: 16,
    fontWeight: "700",
    flexShrink: 1,
    ...platformTextTight,
  },
  actionsBlock: {
    flexDirection: "row",
    gap: 12,
  },
});
