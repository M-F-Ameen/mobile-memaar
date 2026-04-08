import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { useNavigation } from "@react-navigation/native";
import IconActionButton from "@/components/IconActionButton";
import UserAvatar from "@/components/UserAvatar";
import { useTheme } from "@/context/ThemeContext";
import type { RootNavigationProp } from "@/navigation/types";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useRTL } from "@/utils/rtl";

interface Props {
  title: string;
  showBack?: boolean;
  showNotification?: boolean;
  notificationCount?: number;
  onAvatarPress?: () => void;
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
  onNotificationPress,
  testID = "screen-header",
  avatarTestID = "header-avatar",
  notificationTestID = "header-notifications-button",
}: Props) {
  const nav = useNavigation<RootNavigationProp>();
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();
  const { isRTL, textAlign, writingDirection, backIcon, badgeAlign } =
    useRTL();

  const accessoryCluster = (
    <View
      style={[
        styles.accessoryCluster,
        { flexDirection: isRTL ? "row-reverse" : "row" },
      ]}
    >
      <UserAvatar
        onPress={
          onAvatarPress ?? (() => nav.navigate("MainTabs", { screen: "Profile" }))
        }
        testID={avatarTestID}
      />
      {showNotification ? (
        <IconActionButton
          icon="notifications-outline"
          onPress={onNotificationPress ?? (() => nav.navigate("Notifications"))}
          iconColor={colors.foreground}
          boxed={false}
          testID={notificationTestID}
          badgeCount={notificationCount}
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
      <View style={[styles.sideSlot, isRTL ? styles.sideSlotRtl : styles.sideSlotLtr]}>
        {isRTL ? accessoryCluster : null}
      </View>
      <View style={[styles.titleSlot, isRTL ? styles.titleSlotRtl : styles.titleSlotLtr]}>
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
      <View style={[styles.sideSlot, isRTL ? styles.sideSlotRtl : styles.sideSlotLtr]}>
        {isRTL ? null : accessoryCluster}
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
  accessoryCluster: {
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
  title: {
    fontSize: 20,
    fontWeight: "700",
    textAlign: "left",
  },
});
