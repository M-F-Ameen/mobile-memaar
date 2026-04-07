import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import type { ThemeColors } from "@/constants/theme";

type ProfileContactCardProps = {
  emailLabel: string;
  email: string;
  phoneLabel: string;
  phone: string;
  colors: ThemeColors;
  isRTL: boolean;
};

export default function ProfileContactCard({
  emailLabel,
  email,
  phoneLabel,
  phone,
  colors,
  isRTL,
}: ProfileContactCardProps) {
  const rowDirection = isRTL ? "row-reverse" : "row";
  const textAlign = isRTL ? "right" : "left";
  const alignStart = isRTL ? "flex-end" : "flex-start";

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
        isRTL={isRTL}
        rowDirection={rowDirection}
        textAlign={textAlign}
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
        isRTL={isRTL}
        rowDirection={rowDirection}
        textAlign={textAlign}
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
  isRTL: boolean;
  rowDirection: "row" | "row-reverse";
  textAlign: "left" | "right";
  alignStart: "flex-start" | "flex-end";
};

function ContactRow({
  icon,
  label,
  value,
  iconColor,
  iconBackground,
  colors,
  isRTL,
  rowDirection,
  textAlign,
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
              writingDirection: isRTL ? "rtl" : "ltr",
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
              writingDirection: isRTL ? "rtl" : "ltr",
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
