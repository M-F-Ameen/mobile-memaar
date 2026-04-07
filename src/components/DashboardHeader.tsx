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
  const { direction, rowDirection, textAlign, writingDirection, badgeAlign } =
    getRTLProps(isRTL);

  const profileBlock = (
    <View
      style={[
        styles.profileBlock,
        {
          flexDirection: rowDirection,
          justifyContent: isRTL ? "flex-start" : "flex-start",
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
    <View style={[styles.actionsBlock, { flexDirection: rowDirection }]}>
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
          direction,
        },
      ]}
      testID="dashboard-header"
    >
      <View
        style={[
          styles.headerSection,
          isRTL ? styles.headerSectionRight : styles.headerSectionLeft,
        ]}
      >
        {profileBlock}
      </View>
      <View
        style={[
          styles.headerSection,
          isRTL ? styles.headerSectionLeft : styles.headerSectionEnd,
        ]}
      >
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
  headerSection: {
    flex: 1,
    minWidth: 0,
  },
  headerSectionEnd: {
    alignItems: "flex-end",
  },
  headerSectionLeft: {
    alignItems: "flex-start",
  },
  headerSectionRight: {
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
