import React from "react";
import { StyleSheet, Text, View } from "react-native";
import type { ThemeColors } from "@/constants/theme";
import IconActionButton from "@/components/IconActionButton";
import UserAvatar from "@/components/UserAvatar";
import { platformTextTight } from "@/utils/platformStyles";
import { getRTLProps } from "@/utils/rtl";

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
  const {
    rowDirection,
    textAlign,
    writingDirection,
    badgeAlign,
  } =
    getRTLProps(isRTL);

  const profileBlock = (
    <View
      style={[
        styles.profileBlock,
        {
          flexDirection: rowDirection,
        },
      ]}
    >
      <UserAvatar onPress={onProfilePress} />
      <Text
        style={[
          styles.greeting,
          {
            color: colors.foreground,
            textAlign,
            writingDirection,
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
    <View style={[styles.actionsBlock, { flexDirection: isRTL ? "row" : "row" }]}>
      <IconActionButton
        icon="search-outline"
        onPress={onSearchPress}
        iconColor={colors.foreground}
        boxed={false}
        testID="search-button"
      />
      <IconActionButton
        icon="notifications-outline"
        onPress={onNotificationsPress}
        iconColor={colors.foreground}
        boxed={false}
        testID="notifications-button"
        badgeCount={notificationCount}
        badgeBackgroundColor={notificationBadgeColor ?? colors.accent}
        badgeTextColor={notificationBadgeTextColor ?? colors.accentForeground}
        badgeAlign={badgeAlign}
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
          flexDirection: isRTL ? "row-reverse" : "row",
        },
      ]}
      testID="dashboard-header"
    >
      <View style={[styles.profileSlot, isRTL ? styles.profileSlotRtl : null]}>
        {profileBlock}
      </View>
      <View style={[styles.actionsSlot, isRTL ? null : styles.actionsSlotLtr]}>
        {actionsBlock}
      </View>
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
  profileSlot: {
    flex: 1,
    minWidth: 0,
  },
  profileSlotRtl: {
    alignItems: "flex-end",
  },
  actionsSlot: {
    minWidth: 92,
    alignItems: "flex-start",
    justifyContent: "center",
  },
  actionsSlotLtr: {
    alignItems: "flex-end",
  },
  profileBlock: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    maxWidth: "100%",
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
