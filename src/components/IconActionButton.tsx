import React from "react";
import { Ionicons } from "@expo/vector-icons";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { getShadow, platformTextTight } from "@/utils/platformStyles";

type IconName = keyof typeof Ionicons.glyphMap;

interface IconActionButtonProps {
  icon: IconName;
  onPress: () => void;
  backgroundColor: string;
  iconColor: string;
  testID?: string;
  badgeCount?: number;
  badgeBackgroundColor?: string;
  badgeTextColor?: string;
  badgeAlign?: "left" | "right";
}

export default function IconActionButton({
  icon,
  onPress,
  backgroundColor,
  iconColor,
  testID,
  badgeCount,
  badgeBackgroundColor = "#000",
  badgeTextColor = "#fff",
  badgeAlign = "right",
}: IconActionButtonProps) {
  return (
    <TouchableOpacity
      onPress={onPress}
      testID={testID}
      style={[styles.button, { backgroundColor }]}
    >
      <Ionicons name={icon} size={20} color={iconColor} />
      {(badgeCount ?? 0) > 0 && (
        <View
          style={[
            styles.badge,
            {
              backgroundColor: badgeBackgroundColor,
              right: badgeAlign === "right" ? 4 : undefined,
              left: badgeAlign === "left" ? 4 : undefined,
            },
          ]}
        >
          <Text style={[styles.badgeText, { color: badgeTextColor }]}>
            {badgeCount}
          </Text>
        </View>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    width: 48,
    height: 48,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
    ...getShadow("icon"),
  },
  badge: {
    position: "absolute",
    top: 4,
    width: 18,
    height: 18,
    borderRadius: 9,
    alignItems: "center",
    justifyContent: "center",
  },
  badgeText: {
    fontSize: 9,
    fontWeight: "700",
    ...platformTextTight,
  },
});
