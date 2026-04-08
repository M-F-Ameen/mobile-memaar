import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import type { ThemeColors } from "@/constants/theme";
import { getLayoutDefaults } from "@/utils/layoutDefaults";

export type ProfileMenuItem = {
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  iconColor?: string;
  onPress: () => void;
  testID: string;
};

type ProfileMenuSectionProps = {
  items: ProfileMenuItem[];
  colors: ThemeColors;
  isArabic: boolean;
};

export default function ProfileMenuSection({
  items,
  colors,
  isArabic,
}: ProfileMenuSectionProps) {
  const { rowDirection, textAlign, writingDirection, chevronForwardIcon } =
    getLayoutDefaults(isArabic);

  return (
    <View
      style={[
        styles.card,
        { backgroundColor: colors.card, borderColor: colors.border },
      ]}
      testID="profile-menu"
    >
      {items.map((item, index) => (
        <React.Fragment key={item.testID}>
          <TouchableOpacity
            testID={item.testID}
            onPress={item.onPress}
            style={[styles.itemRow, { flexDirection: rowDirection }]}
          >
            <View
              style={[
                styles.iconShell,
                {
                  backgroundColor: (item.iconColor || colors.primary) + "15",
                },
              ]}
            >
              <Ionicons
                name={item.icon}
                size={20}
                color={item.iconColor || colors.primary}
              />
            </View>
            <Text
              style={[
                styles.label,
                {
                  color: colors.foreground,
                  textAlign,
                  writingDirection,
                },
              ]}
            >
              {item.label}
            </Text>
            <Ionicons
              name={chevronForwardIcon}
              size={20}
              color={colors.mutedForeground}
            />
          </TouchableOpacity>
          {index < items.length - 1 && (
            <View style={[styles.divider, { backgroundColor: colors.border }]} />
          )}
        </React.Fragment>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 24,
    borderWidth: 1,
    overflow: "hidden",
  },
  itemRow: {
    alignItems: "center",
    gap: 14,
    paddingHorizontal: 18,
    paddingVertical: 16,
  },
  iconShell: {
    width: 42,
    height: 42,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
  },
  label: {
    flex: 1,
    fontSize: 15,
    fontWeight: "600",
  },
  divider: {
    height: 1,
    marginHorizontal: 18,
  },
});



