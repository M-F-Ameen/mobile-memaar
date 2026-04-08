import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import type { ThemeColors } from "@/constants/theme";
import UserAvatar from "@/components/UserAvatar";
import { getLayoutDefaults } from "@/utils/layoutDefaults";
import type { User } from "@/types";

type ProfileHeroCardProps = {
  user: User;
  colors: ThemeColors;
  isArabic: boolean;
  title: string;
  onEdit: () => void;
};

export default function ProfileHeroCard({
  user,
  colors,
  isArabic,
  title,
  onEdit,
}: ProfileHeroCardProps) {
  const { textAlign, writingDirection } = getLayoutDefaults(isArabic);
  const displayName = isArabic ? user.nameAr : user.name;

  return (
    <View
      style={[
        styles.card,
        {
          backgroundColor: colors.primary,
          borderColor: colors.primaryForeground + "18",
        },
      ]}
      testID="profile-hero"
    >
      <View
        pointerEvents="none"
        style={[styles.highlight, { backgroundColor: colors.primaryForeground + "12" }]}
      />
      <View
        pointerEvents="none"
        style={[styles.glow, { backgroundColor: colors.primaryForeground + "10" }]}
      />

      <View style={styles.avatarWrap}>
        <View style={[styles.avatarRing, { borderColor: colors.accent }]}>
          <View style={[styles.avatarInner, { backgroundColor: colors.card }]}>
            <UserAvatar size={108} testID="profile-avatar" />
          </View>
        </View>
        <TouchableOpacity
          testID="edit-profile-button"
          onPress={onEdit}
          style={[styles.editButton, { backgroundColor: colors.accent }]}
        >
          <Ionicons name="pencil" size={14} color={colors.accentForeground} />
        </TouchableOpacity>
      </View>

      <Text
        style={[
          styles.title,
          {
            color: colors.primaryForeground,
            textAlign,
            writingDirection,
          },
        ]}
      >
        {displayName}
      </Text>
      <Text
        style={[
          styles.subtitle,
          {
            color: colors.primaryForeground + "b8",
            textAlign,
            writingDirection,
          },
        ]}
      >
        {user.customerCode}
      </Text>
      <View style={[styles.tierBadge, { backgroundColor: colors.accent + "18" }]}>
        <Ionicons name="star" size={14} color={colors.accent} />
        <Text
          style={[
            styles.tierText,
            { color: colors.accent, textAlign, writingDirection },
          ]}
        >
          {user.tier}
        </Text>
      </View>
      <Text
        style={[
          styles.caption,
          {
            color: colors.primaryForeground + "a8",
            textAlign,
            writingDirection,
          },
        ]}
      >
        {title}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 28,
    borderWidth: 1,
    paddingHorizontal: 20,
    paddingTop: 28,
    paddingBottom: 24,
    alignItems: "center",
    overflow: "hidden",
  },
  highlight: {
    position: "absolute",
    top: 0,
    left: 16,
    right: 16,
    height: 12,
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
  },
  glow: {
    position: "absolute",
    top: -34,
    right: -10,
    width: 150,
    height: 150,
    borderRadius: 999,
  },
  avatarWrap: {
    position: "relative",
  },
  avatarRing: {
    width: 116,
    height: 116,
    borderRadius: 58,
    borderWidth: 3,
    padding: 3,
  },
  avatarInner: {
    flex: 1,
    borderRadius: 55,
    alignItems: "center",
    justifyContent: "center",
  },
  editButton: {
    position: "absolute",
    bottom: -2,
    right: -2,
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
  },
  title: {
    marginTop: 18,
    fontSize: 24,
    fontWeight: "800",
  },
  subtitle: {
    marginTop: 4,
    fontSize: 14,
    fontWeight: "600",
  },
  tierBadge: {
    marginTop: 14,
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    paddingHorizontal: 16,
    paddingVertical: 7,
    borderRadius: 999,
  },
  tierText: {
    fontSize: 13,
    fontWeight: "700",
  },
  caption: {
    marginTop: 12,
    fontSize: 12,
    lineHeight: 18,
  },
});



