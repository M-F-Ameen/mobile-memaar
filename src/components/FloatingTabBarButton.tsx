import React from "react";
import { StyleSheet, TouchableOpacity, View } from "@/lib/react-native";
import type { BottomTabBarButtonProps } from "@react-navigation/bottom-tabs";
import { getShadow } from "@/utils/platformStyles";

interface FloatingTabBarButtonProps extends BottomTabBarButtonProps {
  activeSurfaceColor: string;
  inactiveSurfaceColor: string;
  activeBorderColor: string;
  inactiveBorderColor: string;
  activeGlossColor: string;
  activeShadeColor: string;
}

export default function FloatingTabBarButton({
  children,
  style,
  accessibilityState,
  accessibilityRole,
  accessibilityLabel,
  testID,
  onPress,
  onLongPress,
  onLayout,
  disabled,
  hitSlop,
  activeSurfaceColor,
  inactiveSurfaceColor,
  activeBorderColor,
  inactiveBorderColor,
  activeGlossColor,
  activeShadeColor,
}: FloatingTabBarButtonProps) {
  const isActive = Boolean(accessibilityState?.selected);

  return (
    <TouchableOpacity
      onPress={onPress ?? undefined}
      onLongPress={onLongPress ?? undefined}
      onLayout={onLayout}
      hitSlop={hitSlop}
      disabled={disabled ?? undefined}
      testID={testID}
      accessibilityRole={accessibilityRole}
      accessibilityLabel={accessibilityLabel}
      accessibilityState={accessibilityState}
      style={[styles.button, style]}
      activeOpacity={0.9}
    >
      <View
        style={[
          styles.inner,
          isActive ? styles.activeInner : styles.inactiveInner,
          {
            backgroundColor: isActive ? activeSurfaceColor : inactiveSurfaceColor,
            borderColor: isActive ? activeBorderColor : inactiveBorderColor,
          },
        ]}
      >
        {isActive ? (
          <View
            pointerEvents="none"
            style={[styles.gloss, { backgroundColor: activeGlossColor }]}
          />
        ) : null}
        {isActive ? (
          <View
            pointerEvents="none"
            style={[styles.shade, { backgroundColor: activeShadeColor }]}
          />
        ) : null}
        {children}
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 4,
  },
  inner: {
    width: "100%",
    minHeight: 52,
    borderRadius: 18,
    borderWidth: 1,
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
  },
  activeInner: {
    ...getShadow("icon"),
  },
  inactiveInner: {},
  gloss: {
    position: "absolute",
    top: 2,
    left: 5,
    right: 5,
    height: "36%",
    borderRadius: 12,
    opacity: 0.9,
  },
  shade: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    height: "34%",
    opacity: 0.6,
  },
});

