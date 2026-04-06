import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useLanguage } from "@/context/LanguageContext";
import { useTheme } from "@/context/ThemeContext";
import { api } from "@/services/api";
import ScreenHeader from "@/components/ScreenHeader";
import type { Notification } from "@/types";

const iconMap: Record<string, keyof typeof Ionicons.glyphMap> = {
  Star: "star-outline",
  CreditCard: "card-outline",
  Gift: "gift-outline",
  TrendingUp: "trending-up-outline",
};

export default function NotificationsScreen() {
  const { t, isRTL } = useLanguage();
  const { colors } = useTheme();
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [filter, setFilter] = useState<"all" | "unread">("all");
  const rowDirection = isRTL ? "row-reverse" : "row";
  const textAlign = isRTL ? "right" : "left";

  useEffect(() => {
    api.getNotifications().then(setNotifications);
  }, []);

  const filtered =
    filter === "unread" ? notifications.filter((n) => !n.read) : notifications;
  const unreadCount = notifications.filter((n) => !n.read).length;
  const markAllRead = () =>
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  const markRead = (id: number) =>
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n)),
    );
  const deleteNotif = (id: number) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
    Alert.alert(t("notificationDeleted"));
  };

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: colors.background,
        direction: isRTL ? "rtl" : "ltr",
      }}
      testID="notifications-screen"
    >
      <ScreenHeader
        title={t("notifications")}
        rightAction={
          <TouchableOpacity
            testID="mark-all-read"
            onPress={markAllRead}
            style={[styles.iconBtn, { backgroundColor: colors.muted }]}
          >
            <Ionicons
              name="checkmark-done-outline"
              size={22}
              color={colors.primary}
            />
          </TouchableOpacity>
        }
      />
      <View
        style={[
          styles.tabs,
          { backgroundColor: colors.muted, flexDirection: rowDirection },
        ]}
      >
        {(["all", "unread"] as const).map((f) => (
          <TouchableOpacity
            key={f}
            testID={`filter-${f}`}
            onPress={() => setFilter(f)}
            style={[
              styles.tab,
              { flexDirection: rowDirection },
              filter === f && { backgroundColor: colors.card },
            ]}
          >
            <Text
              style={{
                fontSize: 14,
                fontWeight: "600",
                color:
                  filter === f ? colors.foreground : colors.mutedForeground,
                textAlign,
              }}
            >
              {f === "all" ? t("allNotifications") : t("unreadNotifications")}
            </Text>
            {f === "unread" && unreadCount > 0 && (
              <View
                style={[
                  styles.unreadBadge,
                  { backgroundColor: colors.destructive },
                ]}
              >
                <Text
                  style={{ fontSize: 10, fontWeight: "700", color: "#fff", textAlign }}
                >
                  {unreadCount}
                </Text>
              </View>
            )}
          </TouchableOpacity>
        ))}
      </View>
      <ScrollView
        contentContainerStyle={{ padding: 20, gap: 16, paddingBottom: 100 }}
      >
        {filtered.length === 0 ? (
          <View style={{ alignItems: "center", paddingTop: 60 }}>
            <Ionicons
              name="notifications-off-outline"
              size={64}
              color={colors.mutedForeground + "40"}
            />
            <Text style={{ color: colors.mutedForeground, marginTop: 16, textAlign }}>
              {t("noNotifications")}
            </Text>
          </View>
        ) : (
          filtered.map((n) => (
            <TouchableOpacity
              key={n.id}
              testID={`notification-item-${n.id}`}
              onPress={() => markRead(n.id)}
              style={[
                styles.card,
                {
                  backgroundColor: colors.card,
                  borderColor: colors.border,
                  flexDirection: rowDirection,
                },
              ]}
            >
              <View style={{ position: "relative" }}>
                <View
                  style={[
                    styles.nIcon,
                    { backgroundColor: colors.primary + "15" },
                  ]}
                >
                  <Ionicons
                    name={iconMap[n.icon] || "star-outline"}
                    size={24}
                    color={colors.primaryForeground}
                  />
                </View>
                {!n.read && (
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
              <View style={{ flex: 1 }}>
                <Text
                  style={{
                    fontSize: 15,
                    fontWeight: "700",
                    color: colors.foreground,
                    textAlign,
                  }}
                >
                  {t(n.title)}
                </Text>
                <Text
                  style={{
                    fontSize: 13,
                    color: colors.mutedForeground,
                    marginTop: 4,
                    textAlign,
                  }}
                >
                  {isRTL ? n.bodyAr : n.body}
                </Text>
                <Text
                  style={{
                    fontSize: 11,
                    color: colors.mutedForeground + "99",
                    marginTop: 6,
                    textAlign,
                  }}
                >
                  {isRTL ? n.timeAr : n.time}
                </Text>
              </View>
              <TouchableOpacity
                testID={`delete-notification-${n.id}`}
                onPress={() => deleteNotif(n.id)}
                style={[
                  styles.deleteBtn,
                  { backgroundColor: colors.destructive + "10" },
                ]}
              >
                <Ionicons
                  name="trash-outline"
                  size={18}
                  color={colors.destructive}
                />
              </TouchableOpacity>
            </TouchableOpacity>
          ))
        )}
      </ScrollView>
    </View>
  );
}
const styles = StyleSheet.create({
  iconBtn: {
    width: 40,
    height: 40,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
  },
  tabs: {
    flexDirection: "row",
    marginHorizontal: 20,
    borderRadius: 16,
    padding: 6,
    marginTop: 8,
    marginBottom: 8,
  },
  tab: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 12,
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "center",
    gap: 6,
  },
  unreadBadge: {
    width: 22,
    height: 22,
    borderRadius: 11,
    alignItems: "center",
    justifyContent: "center",
  },
  card: {
    flexDirection: "row",
    alignItems: "flex-start",
    borderRadius: 24,
    padding: 20,
    gap: 16,
    borderWidth: 1,
  },
  nIcon: {
    width: 56,
    height: 56,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
  },
  unreadDot: {
    position: "absolute",
    top: -2,
    left: -2,
    width: 12,
    height: 12,
    borderRadius: 6,
  },
  deleteBtn: {
    width: 40,
    height: 40,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
  },
});
