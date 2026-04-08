import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { useTheme } from "@/context/ThemeContext";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useRTL } from "@/utils/rtl";

interface Props {
  title: string;
  showBack?: boolean;
  rightAction?: React.ReactNode;
}

export default function ScreenHeader({
  title,
  showBack = true,
  rightAction,
}: Props) {
  const nav = useNavigation();
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();
  const { isRTL, textAlign, writingDirection, backIcon } = useRTL();

  const backButton = showBack ? (
    <TouchableOpacity
      testID="back-button"
      onPress={() => nav.goBack()}
      style={[styles.backBtn, { backgroundColor: colors.muted }]}
    >
      <Ionicons name={backIcon} size={22} color={colors.foreground} />
    </TouchableOpacity>
  ) : null;

  const leftSlot = isRTL ? rightAction : backButton;
  const rightSlot = isRTL ? backButton : rightAction;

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
      testID="screen-header"
    >
      <View
        style={[
          styles.sideSlot,
          isRTL ? styles.sideSlotRtl : styles.sideSlotLtr,
        ]}
      >
        {leftSlot}
      </View>
      <View
        style={[
          styles.titleSlot,
          isRTL ? styles.titleSlotRtl : styles.titleSlotLtr,
        ]}
      >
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
      <View
        style={[
          styles.sideSlot,
          isRTL ? styles.sideSlotRtl : styles.sideSlotLtr,
        ]}
      >
        {rightSlot}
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
    alignItems: "flex-start",
  },
  sideSlotRtl: {
    alignItems: "flex-end",
  },
  backBtn: {
    width: 40,
    height: 40,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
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
