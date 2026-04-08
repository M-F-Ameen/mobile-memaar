import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import type { ThemeColors } from "@/constants/theme";
import { getLayoutDefaults } from "@/utils/layoutDefaults";

type ProfileContactCardProps = {
  emailLabel: string;
  email: string;
  phoneLabel: string;
  phone: string;
  colors: ThemeColors;
  isArabic: boolean;
};

export default function ProfileContactCard({
  emailLabel,
  email,
  phoneLabel,
  phone,
  colors,
  isArabic,
}: ProfileContactCardProps) {
  const { rowDirection, textAlign, writingDirection, alignStart } =
    getLayoutDefaults(isArabic);

  return (
    <View
      style={[
        styles.card,
        { backgroundColor: colors.card, borderColor: colors.border },
      ]}
      testID="contact-info"
    >
      <ContactRow
        icon="mail-outline"
        label={emailLabel}
        value={email}
        iconColor={colors.info}
        iconBackground={colors.info + "15"}
        colors={colors}
        isArabic={isArabic}
        rowDirection={rowDirection}
        textAlign={textAlign}
        writingDirection={writingDirection}
        alignStart={alignStart}
      />
      <View style={[styles.divider, { backgroundColor: colors.border }]} />
      <ContactRow
        icon="call-outline"
        label={phoneLabel}
        value={phone}
        iconColor={colors.success}
        iconBackground={colors.success + "15"}
        colors={colors}
        isArabic={isArabic}
        rowDirection={rowDirection}
        textAlign={textAlign}
        writingDirection={writingDirection}
        alignStart={alignStart}
      />
    </View>
  );
}

type ContactRowProps = {
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  value: string;
  iconColor: string;
  iconBackground: string;
  colors: ThemeColors;
  isArabic: boolean;
  rowDirection: "row" | "row-reverse";
  textAlign: "left" | "right";
  writingDirection: "ltr" | "rtl";
  alignStart: "flex-start" | "flex-end";
};

function ContactRow({
  icon,
  label,
  value,
  iconColor,
  iconBackground,
  colors,
  isArabic,
  rowDirection,
  textAlign,
  writingDirection,
  alignStart,
}: ContactRowProps) {
  return (
    <View style={[styles.row, { flexDirection: rowDirection }]}>
      <View style={[styles.iconShell, { backgroundColor: iconBackground }]}>
        <Ionicons name={icon} size={20} color={iconColor} />
      </View>
      <View style={{ flex: 1, alignItems: alignStart }}>
        <Text
          style={[
            styles.label,
            {
              color: colors.mutedForeground,
              textAlign,
              writingDirection,
            },
          ]}
        >
          {label}
        </Text>
        <Text
          style={[
            styles.value,
            {
              color: colors.foreground,
              textAlign,
              writingDirection,
            },
          ]}
        >
          {value}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 24,
    borderWidth: 1,
    overflow: "hidden",
  },
  row: {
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
    fontSize: 11,
    fontWeight: "500",
  },
  value: {
    marginTop: 3,
    fontSize: 14,
    fontWeight: "600",
  },
  divider: {
    height: 1,
    marginHorizontal: 18,
  },
});



