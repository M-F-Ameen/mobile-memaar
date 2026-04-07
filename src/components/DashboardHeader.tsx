import React from "react";
import { StyleSheet, Text, View } from "react-native";
import type { ThemeColors } from "@/constants/theme";
import IconActionButton from "@/components/IconActionButton";
import UserAvatar from "@/components/UserAvatar";

interface DashboardHeaderProps {
  isRTL: boolean;
  topInset: number;
  colors: ThemeColors;
  greeting: string;
  notificationCount: number;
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
          },
        ]}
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
        badgeBackgroundColor={colors.accent}
        badgeTextColor={colors.accentForeground}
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
  },
  actionsBlock: {
    flexDirection: "row",
    gap: 12,
  },
});
