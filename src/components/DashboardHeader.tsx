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
    textAlign,
    writingDirection,
    badgeAlign,
  } = getRTLProps(isRTL);

  const profileBlock = (
    <View
      style={[
        styles.profileBlock,
        isRTL ? styles.profileBlockRtl : styles.profileBlockLtr,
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
    <View
      style={[
        styles.actionsBlock,
        isRTL ? styles.actionsBlockRtl : styles.actionsBlockLtr,
      ]}
    >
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
          direction: "ltr",
        },
      ]}
      testID="dashboard-header"
    >
      {isRTL ? (
        <>
          <View style={[styles.actionsSlot, styles.actionsSlotRtl]}>
            {actionsBlock}
          </View>
          <View style={[styles.profileSlot, styles.profileSlotRtl]}>
            {profileBlock}
          </View>
        </>
      ) : (
        <>
          <View style={styles.profileSlot}>{profileBlock}</View>
          <View style={[styles.actionsSlot, styles.actionsSlotLtr]}>
            {actionsBlock}
          </View>
        </>
      )}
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
    flexShrink: 0,
    justifyContent: "center",
  },
  actionsSlotRtl: {
    alignItems: "flex-start",
  },
  actionsSlotLtr: {
    alignItems: "flex-end",
  },
  profileBlock: {
    alignItems: "center",
    gap: 8,
    maxWidth: "100%",
  },
  profileBlockLtr: {
    flexDirection: "row",
  },
  profileBlockRtl: {
    flexDirection: "row-reverse",
  },
  greeting: {
    fontSize: 16,
    fontWeight: "700",
    flexShrink: 1,
    ...platformTextTight,
  },
  actionsBlock: {
    alignItems: "center",
    gap: 12,
  },
  actionsBlockLtr: {
    flexDirection: "row",
  },
  actionsBlockRtl: {
    flexDirection: "row-reverse",
  },
});
