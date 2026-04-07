import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import type { ThemeColors } from "@/constants/theme";
import type { Notification } from "@/types";

const iconMap: Record<string, keyof typeof Ionicons.glyphMap> = {
  Star: "star-outline",
  CreditCard: "card-outline",
  Gift: "gift-outline",
  TrendingUp: "trending-up-outline",
};

type NotificationCardProps = {
  notification: Notification;
  colors: ThemeColors;
  isRTL: boolean;
  onPress: () => void;
  onDelete: () => void;
};

export default function NotificationCard({
  notification,
  colors,
  isRTL,
  onPress,
  onDelete,
}: NotificationCardProps) {
  const rowDirection = isRTL ? "row-reverse" : "row";
  const textAlign = isRTL ? "right" : "left";
  const body = isRTL ? notification.bodyAr : notification.body;
  const time = isRTL ? notification.timeAr : notification.time;

  return (
    <TouchableOpacity
      testID={`notification-item-${notification.id}`}
      onPress={onPress}
      style={[
        styles.card,
        {
          backgroundColor: colors.card,
          borderColor: notification.read ? colors.border : colors.primary + "28",
          flexDirection: rowDirection,
        },
      ]}
    >
      <View
        pointerEvents="none"
        style={[
          styles.glow,
          {
            backgroundColor: notification.read
              ? colors.muted + "80"
              : colors.primary + "10",
          },
        ]}
      />
      <View style={styles.iconWrap}>
        <View
          style={[
            styles.iconShell,
            {
              backgroundColor: notification.read
                ? colors.muted
                : colors.primary + "16",
            },
          ]}
        >
          <Ionicons
            name={iconMap[notification.icon] || "notifications-outline"}
            size={22}
            color={notification.read ? colors.foreground : colors.primary}
          />
        </View>
        {!notification.read && (
          <View
            style={[
              styles.unreadDot,
              {
                backgroundColor: colors.info,
                left: isRTL ? undefined : -2,
                right: isRTL ? -2 : undefined,
              },
            ]}
          />
        )}
      </View>

      <View style={styles.content}>
        <View style={[styles.titleRow, { flexDirection: rowDirection }]}>
          <Text
            style={[
              styles.title,
              {
                color: colors.foreground,
                textAlign,
                writingDirection: isRTL ? "rtl" : "ltr",
              },
            ]}
          >
            {notification.title}
          </Text>
          {!notification.read && (
            <View
              style={[
                styles.newBadge,
                { backgroundColor: colors.primary + "14" },
              ]}
            >
              <Text style={[styles.newBadgeText, { color: colors.primary }]}>
                {isRTL ? "جديد" : "New"}
              </Text>
            </View>
          )}
        </View>

        <Text
          style={[
            styles.body,
            {
              color: colors.mutedForeground,
              textAlign,
              writingDirection: isRTL ? "rtl" : "ltr",
            },
          ]}
        >
          {body}
        </Text>

        <View style={[styles.footerRow, { flexDirection: rowDirection }]}>
          <Text
            style={[
              styles.time,
              {
                color: colors.mutedForeground + "bb",
                textAlign,
                writingDirection: isRTL ? "rtl" : "ltr",
              },
            ]}
          >
            {time}
          </Text>
          <TouchableOpacity
            testID={`delete-notification-${notification.id}`}
            onPress={onDelete}
            style={[
              styles.deleteButton,
              { backgroundColor: colors.destructive + "10" },
            ]}
          >
            <Ionicons
              name="trash-outline"
              size={16}
              color={colors.destructive}
            />
          </TouchableOpacity>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 24,
    padding: 18,
    gap: 14,
    borderWidth: 1,
    overflow: "hidden",
  },
  glow: {
    position: "absolute",
    top: -18,
    right: -10,
    width: 110,
    height: 110,
    borderRadius: 999,
  },
  iconWrap: {
    position: "relative",
  },
  iconShell: {
    width: 56,
    height: 56,
    borderRadius: 18,
    alignItems: "center",
    justifyContent: "center",
  },
  unreadDot: {
    position: "absolute",
    top: -2,
    width: 12,
    height: 12,
    borderRadius: 6,
  },
  content: {
    flex: 1,
    gap: 10,
  },
  titleRow: {
    justifyContent: "space-between",
    alignItems: "center",
    gap: 10,
  },
  title: {
    flex: 1,
    fontSize: 15,
    fontWeight: "800",
  },
  newBadge: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 999,
  },
  newBadgeText: {
    fontSize: 10,
    fontWeight: "800",
  },
  body: {
    fontSize: 13,
    lineHeight: 20,
  },
  footerRow: {
    justifyContent: "space-between",
    alignItems: "center",
    gap: 12,
  },
  time: {
    fontSize: 11,
    fontWeight: "600",
  },
  deleteButton: {
    width: 34,
    height: 34,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
});
