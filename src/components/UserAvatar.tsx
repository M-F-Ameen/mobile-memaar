import React, { memo } from "react";
import {
  Image,
  StyleSheet,
  TouchableOpacity,
  View,
  type ImageSourcePropType,
} from "@/lib/react-native";
import { getShadow } from "@/utils/platformStyles";

interface UserAvatarProps {
  size?: number;
  onPress?: () => void;
  testID?: string;
  source?: ImageSourcePropType;
}

const DEFAULT_USER_IMAGE = require("../../assets/user-image-avatar.jpg");

function UserAvatar({
  size = 40,
  onPress,
  testID,
  source = DEFAULT_USER_IMAGE,
}: UserAvatarProps) {
  const shellSize = size + 4;
  const defaultSource = typeof source === "number" ? source : undefined;
  const avatar = (
    <View
      style={[
        styles.shell,
        {
          width: shellSize,
          height: shellSize,
          borderRadius: shellSize / 2,
        },
      ]}
    >
      <View style={styles.shellHighlight} pointerEvents="none" />
      <View style={styles.shellShadow} pointerEvents="none" />
      <Image
        source={source}
        defaultSource={defaultSource}
        fadeDuration={0}
        resizeMode="cover"
        style={[
          styles.image,
          {
            width: size,
            height: size,
            borderRadius: size / 2,
          },
        ]}
      />
    </View>
  );

  if (!onPress) return <View testID={testID}>{avatar}</View>;

  return (
    <TouchableOpacity onPress={onPress} testID={testID} activeOpacity={0.9}>
      {avatar}
    </TouchableOpacity>
  );
}

export default memo(UserAvatar);

const styles = StyleSheet.create({
  shell: {
    backgroundColor: "#f6f8fd",
    borderWidth: 1,
    borderColor: "#d6deeb",
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
    position: "relative",
    ...getShadow("icon"),
  },
  shellHighlight: {
    position: "absolute",
    top: 1,
    left: 2,
    width: "52%",
    height: "30%",
    borderRadius: 99,
    backgroundColor: "rgba(255,255,255,0.85)",
    opacity: 0.9,
  },
  shellShadow: {
    position: "absolute",
    bottom: 1,
    right: 2,
    width: "54%",
    height: "32%",
    borderRadius: 99,
    backgroundColor: "rgba(66,86,126,0.24)",
    opacity: 0.6,
  },
  image: {
    width: 32,
    height: 32,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.55)",
  },
});

