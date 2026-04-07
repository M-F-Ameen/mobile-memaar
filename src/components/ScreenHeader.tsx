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
  const { rowDirection, textAlign, writingDirection, backIcon } = useRTL();

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: colors.background,
          paddingTop: insets.top + 14,
          flexDirection: rowDirection,
        },
      ]}
      testID="screen-header"
    >
      {showBack && (
        <TouchableOpacity
          testID="back-button"
          onPress={() => nav.goBack()}
          style={[styles.backBtn, { backgroundColor: colors.muted }]}
        >
          <Ionicons
            name={backIcon}
            size={22}
            color={colors.foreground}
          />
        </TouchableOpacity>
      )}
      <Text
        style={[
          styles.title,
          { color: colors.foreground, textAlign, writingDirection },
        ]}
        numberOfLines={1}
      >
        {title}
      </Text>
      {rightAction && <View>{rightAction}</View>}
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
  backBtn: {
    width: 40,
    height: 40,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
  },
  title: { flex: 1, fontSize: 20, fontWeight: "700", textAlign: "left" },
});
