import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import type { ThemeColors } from "@/constants/theme";
import { getLayoutDefaults } from "@/utils/layoutDefaults";

type FilterValue = "all" | "unread";

type NotificationsFilterTabsProps = {
  activeFilter: FilterValue;
  unreadCount: number;
  isArabic: boolean;
  colors: ThemeColors;
  allLabel: string;
  unreadLabel: string;
  onChange: (filter: FilterValue) => void;
};

export default function NotificationsFilterTabs({
  activeFilter,
  unreadCount,
  isArabic,
  colors,
  allLabel,
  unreadLabel,
  onChange,
}: NotificationsFilterTabsProps) {
  const { rowDirection, textAlign, writingDirection } = getLayoutDefaults(isArabic);

  return (
    <View
      style={[
        styles.container,
        { backgroundColor: colors.muted, flexDirection: rowDirection },
      ]}
    >
      {(
        [
          { key: "all" as const, label: allLabel },
          { key: "unread" as const, label: unreadLabel },
        ] as const
      ).map((tab) => {
        const isActive = activeFilter === tab.key;

        return (
          <TouchableOpacity
            key={tab.key}
            testID={`filter-${tab.key}`}
            onPress={() => onChange(tab.key)}
            style={[
              styles.tab,
              { flexDirection: rowDirection },
              isActive && {
                backgroundColor: colors.card,
                borderColor: colors.border,
              },
            ]}
          >
            <Text
              style={[
                styles.label,
                {
                  color: isActive ? colors.foreground : colors.mutedForeground,
                  textAlign,
                  writingDirection,
                },
              ]}
            >
              {tab.label}
            </Text>
            {tab.key === "unread" && unreadCount > 0 && (
              <View
                style={[
                  styles.badge,
                  { backgroundColor: colors.destructive },
                ]}
              >
                <Text
                  style={[styles.badgeText, { textAlign, writingDirection }]}
                >
                  {unreadCount}
                </Text>
              </View>
            )}
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    borderRadius: 18,
    padding: 6,
    gap: 6,
  },
  tab: {
    flex: 1,
    minHeight: 48,
    paddingHorizontal: 14,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    borderWidth: 1,
    borderColor: "transparent",
  },
  label: {
    fontSize: 14,
    fontWeight: "700",
  },
  badge: {
    minWidth: 22,
    height: 22,
    paddingHorizontal: 6,
    borderRadius: 11,
    alignItems: "center",
    justifyContent: "center",
  },
  badgeText: {
    color: "#fff",
    fontSize: 10,
    fontWeight: "800",
  },
});



