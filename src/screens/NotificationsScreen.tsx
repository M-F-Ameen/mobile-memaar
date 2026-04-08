import React, { useEffect, useMemo, useState } from "react";
import {
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  useWindowDimensions,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import NotificationCard from "@/components/notifications/NotificationCard";
import NotificationsFilterTabs from "@/components/notifications/NotificationsFilterTabs";
import ScreenHeader from "@/components/ScreenHeader";
import { useLanguage } from "@/context/LanguageContext";
import { useTheme } from "@/context/ThemeContext";
import { api } from "@/services/api";
import type { Notification } from "@/types";

export default function NotificationsScreen() {
  const { t, isRTL } = useLanguage();
  const { colors } = useTheme();
  const { width } = useWindowDimensions();
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [filter, setFilter] = useState<"all" | "unread">("all");

  const rowDirection = isRTL ? "row-reverse" : "row";
  const textAlign = isRTL ? "right" : "left";
  const isCompact = width < 380;
  const horizontalPadding = isCompact ? 16 : 20;

  useEffect(() => {
    api.getNotifications().then(setNotifications);
  }, []);

  const unreadCount = notifications.filter((notification) => !notification.read).length;
  const filteredNotifications =
    filter === "unread"
      ? notifications.filter((notification) => !notification.read)
      : notifications;

  const latestTimeLabel = filteredNotifications[0]
    ? isRTL
      ? filteredNotifications[0].timeAr
      : filteredNotifications[0].time
    : null;

  const summaryTitle = isRTL ? "مركز الإشعارات" : "Notification Center";
  const summarySubtitle = isRTL
    ? "تابع آخر التنبيهات والعروض والتحديثات المهمة في مكان منظم."
    : "Keep track of important alerts, offers, and updates in one organized place.";

  const markAllRead = () => {
    setNotifications((prev) => prev.map((notification) => ({ ...notification, read: true })));
  };

  const markRead = (id: number) => {
    setNotifications((prev) =>
      prev.map((notification) =>
        notification.id === id ? { ...notification, read: true } : notification
      )
    );
  };

  const deleteNotification = (id: number) => {
    setNotifications((prev) => prev.filter((notification) => notification.id !== id));
    Alert.alert(t("notificationDeleted"));
  };

  const heroStats = useMemo(
    () => [
      {
        key: "all",
        label: t("allNotifications"),
        value: notifications.length,
        tone: colors.primary,
      },
      {
        key: "unread",
        label: t("unreadNotifications"),
        value: unreadCount,
        tone: colors.destructive,
      },
    ],
    [colors.destructive, colors.primary, notifications.length, t, unreadCount]
  );

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: colors.background,
        direction: isRTL ? "rtl" : "ltr",
      }}
      testID="notifications-screen"
    >
      <ScreenHeader title={t("notifications")} />

      <ScrollView
        contentContainerStyle={{
          paddingHorizontal: horizontalPadding,
          paddingBottom: 100,
          gap: 16,
        }}
      >
        <View
          style={[
            styles.heroCard,
            {
              backgroundColor: colors.card,
              borderColor: colors.border,
            },
          ]}
        >
          <View
            pointerEvents="none"
            style={[styles.heroGlow, { backgroundColor: colors.primary + "10" }]}
          />
          <View
            style={[styles.heroTopRow, { flexDirection: rowDirection }]}
          >
            <View style={styles.heroCopy}>
              <Text
                style={[
                  styles.heroTitle,
                  {
                    color: colors.foreground,
                    textAlign,
                    writingDirection: isRTL ? "rtl" : "ltr",
                  },
                ]}
              >
                {summaryTitle}
              </Text>
              <Text
                style={[
                  styles.heroSubtitle,
                  {
                    color: colors.mutedForeground,
                    textAlign,
                    writingDirection: isRTL ? "rtl" : "ltr",
                  },
                ]}
              >
                {summarySubtitle}
              </Text>
            </View>
            <View
              style={[
                styles.heroIconShell,
                { backgroundColor: colors.primary + "14" },
              ]}
            >
              <Ionicons
                name="notifications-outline"
                size={22}
                color={colors.primary}
              />
            </View>
          </View>

          <View style={[styles.heroStatsRow, { flexDirection: rowDirection }]}>
            {heroStats.map((item) => (
              <View
                key={item.key}
                style={[
                  styles.heroStatCard,
                  {
                    backgroundColor: colors.muted,
                    borderColor: colors.border,
                  },
                ]}
              >
                <Text style={[styles.heroStatValue, { color: item.tone }]}>
                  {item.value}
                </Text>
                <Text
                  style={[
                    styles.heroStatLabel,
                    {
                      color: colors.mutedForeground,
                      textAlign,
                      writingDirection: isRTL ? "rtl" : "ltr",
                    },
                  ]}
                >
                  {item.label}
                </Text>
              </View>
            ))}
          </View>

          {latestTimeLabel && (
            <View
              style={[
                styles.heroFooterChip,
                {
                  backgroundColor: colors.primary + "10",
                  alignSelf: isRTL ? "flex-end" : "flex-start",
                  flexDirection: rowDirection,
                },
              ]}
            >
              <Ionicons name="time-outline" size={14} color={colors.primary} />
              <Text
                style={[
                  styles.heroFooterText,
                  {
                    color: colors.primary,
                    textAlign,
                    writingDirection: isRTL ? "rtl" : "ltr",
                  },
                ]}
              >
                {isRTL ? `آخر تحديث ${latestTimeLabel}` : `Latest update ${latestTimeLabel}`}
              </Text>
            </View>
          )}
        </View>

        <NotificationsFilterTabs
          activeFilter={filter}
          unreadCount={unreadCount}
          isRTL={isRTL}
          colors={colors}
          allLabel={t("allNotifications")}
          unreadLabel={t("unreadNotifications")}
          onChange={setFilter}
        />

        {notifications.length > 0 ? (
          <TouchableOpacity
            testID="mark-all-read"
            onPress={markAllRead}
            style={[
              styles.inlineAction,
              {
                backgroundColor: colors.muted,
                alignSelf: isRTL ? "flex-end" : "flex-start",
                flexDirection: rowDirection,
              },
            ]}
          >
            <Ionicons
              name="checkmark-done-outline"
              size={18}
              color={colors.primary}
            />
            <Text
              style={[
                styles.inlineActionText,
                {
                  color: colors.primary,
                  textAlign,
                  writingDirection: isRTL ? "rtl" : "ltr",
                },
              ]}
            >
              {isRTL ? "تحديد الكل كمقروء" : "Mark all as read"}
            </Text>
          </TouchableOpacity>
        ) : null}

        {filteredNotifications.length === 0 ? (
          <View
            style={[
              styles.emptyState,
              {
                backgroundColor: colors.card,
                borderColor: colors.border,
              },
            ]}
          >
            <View
              style={[
                styles.emptyIconShell,
                { backgroundColor: colors.muted },
              ]}
            >
              <Ionicons
                name="notifications-off-outline"
                size={36}
                color={colors.mutedForeground}
              />
            </View>
            <Text
              style={[
                styles.emptyTitle,
                {
                  color: colors.foreground,
                  textAlign,
                  writingDirection: isRTL ? "rtl" : "ltr",
                },
              ]}
            >
              {t("noNotifications")}
            </Text>
            <Text
              style={[
                styles.emptySubtitle,
                {
                  color: colors.mutedForeground,
                  textAlign,
                  writingDirection: isRTL ? "rtl" : "ltr",
                },
              ]}
            >
              {isRTL
                ? "سنظهر لك هنا كل التحديثات المهمة بمجرد وصولها."
                : "Important updates will appear here as soon as they arrive."}
            </Text>
          </View>
        ) : (
          filteredNotifications.map((notification) => (
            <NotificationCard
              key={notification.id}
              notification={{ ...notification, title: t(notification.title) }}
              colors={colors}
              isRTL={isRTL}
              onPress={() => markRead(notification.id)}
              onDelete={() => deleteNotification(notification.id)}
            />
          ))
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  inlineAction: {
    borderRadius: 999,
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  inlineActionText: {
    fontSize: 12,
    fontWeight: "700",
  },
  heroCard: {
    marginTop: 6,
    borderRadius: 26,
    padding: 18,
    borderWidth: 1,
    overflow: "hidden",
    gap: 16,
  },
  heroGlow: {
    position: "absolute",
    top: -28,
    right: -12,
    width: 140,
    height: 140,
    borderRadius: 999,
  },
  heroTopRow: {
    justifyContent: "space-between",
    alignItems: "flex-start",
    gap: 14,
  },
  heroCopy: {
    flex: 1,
    gap: 6,
  },
  heroTitle: {
    fontSize: 20,
    fontWeight: "800",
  },
  heroSubtitle: {
    fontSize: 13,
    lineHeight: 20,
  },
  heroIconShell: {
    width: 48,
    height: 48,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
  },
  heroStatsRow: {
    gap: 10,
  },
  heroStatCard: {
    flex: 1,
    minHeight: 82,
    borderRadius: 18,
    borderWidth: 1,
    padding: 14,
    justifyContent: "center",
    gap: 6,
  },
  heroStatValue: {
    fontSize: 24,
    fontWeight: "800",
  },
  heroStatLabel: {
    fontSize: 12,
    fontWeight: "600",
  },
  heroFooterChip: {
    alignItems: "center",
    gap: 8,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 999,
  },
  heroFooterText: {
    fontSize: 12,
    fontWeight: "700",
  },
  emptyState: {
    alignItems: "center",
    paddingHorizontal: 24,
    paddingVertical: 36,
    borderRadius: 24,
    borderWidth: 1,
    gap: 12,
  },
  emptyIconShell: {
    width: 72,
    height: 72,
    borderRadius: 24,
    alignItems: "center",
    justifyContent: "center",
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: "700",
  },
  emptySubtitle: {
    fontSize: 13,
    lineHeight: 20,
  },
});
